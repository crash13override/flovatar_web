#!/usr/bin/env node
// Flovatar STL worker (agent box, KB notes/stl-service.md "Agent worker"). No dependencies: node >= 20 only.
//
// Claims STL builds from the site job API (/api/stl-jobs, bearer = the site's RENDER_WORKER_TOKEN), concatenates the
// listed part files of the local library (STL_PARTS_DIR: {category}__{name}.tri raw 50-byte triangle records +
// manifest.json) behind the binary-STL header, gzips, PUTs the object to R2 with the scoped images token (only
// `[testnet/]flovatar/stl/{id}.stl` keys) and reports back; the site checks the object on R2 before recording it.
// The site decides WHAT goes into a file (loadout -> ordered parts -> parts hash); this only builds and uploads.
//
// Env: R2_IMAGES_ACCESS_KEY_ID / R2_IMAGES_SECRET_ACCESS_KEY / R2_IMAGES_ENDPOINT, STL_WORKER_TOKEN_FLOVATAR,
//   STL_WORKER_TOKEN_TESTNET_FLOVATAR (sites without a token are skipped), STL_PARTS_DIR (~/stl-parts),
//   STL_TMP_DIR (~/.cache/stl-worker), STL_IDLE_SECONDS (30), STL_MAX_LOAD (1.5 x cores), STL_SITES (comma list).
// Args: --once (one job then exit) | --exit-when-idle | --status (print each site's queue counts)
import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import https from 'node:https';
import os from 'node:os';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const UA = 'Mozilla/5.0 (X11; Linux x86_64) FlovatarStlWorker/1.0';
const KEY_RE = /^(testnet\/)?flovatar\/stl\/[0-9]{1,9}\.stl$/;
const PART_RE = /^[A-Za-z0-9_-]+__[A-Za-z0-9_.-]+\.tri$/;
const ALL_SITES = [
  { name: 'flovatar', base: 'https://flovatar.com', bucket: 'flovatar', prefix: '', token: 'STL_WORKER_TOKEN_FLOVATAR' },
  { name: 'testnet-flovatar', base: 'https://testnet.flovatar.com', bucket: 'flovatar', prefix: 'testnet/', token: 'STL_WORKER_TOKEN_TESTNET_FLOVATAR', testnet: true },
];
const args = process.argv.slice(2);
const flag = f => args.includes(f);
const PARTS_DIR = process.env.STL_PARTS_DIR || path.join(os.homedir(), 'stl-parts');
const TMP_DIR = process.env.STL_TMP_DIR || path.join(os.homedir(), '.cache', 'stl-worker');
const IDLE_S = Number(process.env.STL_IDLE_SECONDS || 30);
const MAX_LOAD = Number(process.env.STL_MAX_LOAD || os.cpus().length * 1.5);
const only = (process.env.STL_SITES || '').split(',').filter(Boolean);
const sites = ALL_SITES.filter(s => (!only.length || only.includes(s.name)) && process.env[s.token])
  .map(s => ({ ...s, secret: process.env[s.token], backoffUntil: 0, errors: 0 }));
for (const s of ALL_SITES) delete process.env[s.token];
let stopping = false;
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { stopping = true; });

const log = (event, data = {}) => console.log(JSON.stringify({ t: new Date().toISOString(), event, ...data }));
const sleep = ms => new Promise(r => setTimeout(r, ms));

// node:https rather than fetch(): Cloudflare's WAF on flovatar.com answers undici's fetch fingerprint with 403.
function api(site, method, p, body) {
  const u = new URL(p, site.base);
  if (u.origin !== new URL(site.base).origin) return Promise.reject(new Error('cross-origin api path'));
  const payload = body ? Buffer.from(JSON.stringify(body)) : null;
  return new Promise((resolve, reject) => {
    const req = https.request(u, { method, timeout: 60000, headers: {
      Authorization: 'Bearer ' + site.secret, Accept: 'application/json', 'User-Agent': UA,
      ...(payload ? { 'Content-Type': 'application/json', 'Content-Length': payload.length } : {}) } }, res => {
      const chunks = []; let n = 0;
      res.on('data', d => { n += d.length; if (n > 5 * 1024 * 1024) req.destroy(new Error('response too large')); else chunks.push(d); });
      res.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        let json = null; try { json = JSON.parse(text); } catch { /* html error page */ }
        resolve({ status: res.statusCode, json, text });
      });
    });
    req.on('timeout', () => req.destroy(new Error('api timeout')));
    req.on('error', reject);
    req.end(payload || undefined);
  });
}

let manifest = null, manifestMtime = 0;
async function loadManifest() {
  const f = path.join(PARTS_DIR, 'manifest.json');
  const st = await fsp.stat(f);
  if (!manifest || st.mtimeMs !== manifestMtime) {
    manifest = JSON.parse(await fsp.readFile(f, 'utf8')).parts || {};
    manifestMtime = st.mtimeMs;
  }
  return manifest;
}

// The job must describe exactly what this worker may write, and parts that this library has in the same version.
async function validateJob(site, job) {
  const errs = [];
  if (!Number.isInteger(job.flow_id) || job.flow_id < 0) errs.push('flow_id');
  if (!/^[0-9a-f]{40}$/.test(job.hash || '')) errs.push('hash');
  const st = job.storage || {};
  if (st.bucket !== site.bucket) errs.push('bucket ' + st.bucket);
  if (st.key !== `${site.prefix}flovatar/stl/${job.flow_id}.stl` || !KEY_RE.test(st.key || '')) errs.push('key ' + st.key);
  if (st.content_type !== 'model/stl' || st.content_encoding !== 'gzip') errs.push('content headers');
  if (!Array.isArray(job.parts) || !job.parts.length) errs.push('parts');
  const m = await loadManifest();
  let tris = 0;
  for (const p of job.parts || []) {
    if (!PART_RE.test(p.file || '')) { errs.push('part file ' + p.file); continue; }
    const mine = m[p.name];
    if (!mine) { errs.push('part not in this library: ' + p.name); continue; }
    if (mine.sha256 !== p.sha256 || mine.tris !== p.tris) { errs.push('part version differs: ' + p.name); continue; }
    let size = -1; try { size = (await fsp.stat(path.join(PARTS_DIR, p.file))).size; } catch { /* missing */ }
    if (size !== p.tris * 50) errs.push(`part file size ${p.file}: ${size}, expected ${p.tris * 50}`);
    tris += p.tris;
  }
  if (tris !== job.triangles) errs.push(`triangles ${job.triangles} != parts ${tris}`);
  return errs;
}

const tap = (hash, counter) => new Transform({ transform(chunk, _e, cb) { hash.update(chunk); counter.n += chunk.length; cb(null, chunk); } });

// 80-byte header (label padded with spaces) + uint32 LE triangle count + part files, gzip (same as StlCombiner::combine).
export async function build(job, out) {
  const raw = crypto.createHash('sha256'), rawN = { n: 0 };
  const gzMd5 = crypto.createHash('md5'), gzN = { n: 0 };
  const head = Buffer.alloc(84, 0x20);
  head.write(String(job.label).slice(0, 80), 0, 'latin1');
  head.writeUInt32LE(job.triangles, 80);
  async function* source() {
    yield head;
    for (const p of job.parts) {
      for await (const chunk of fs.createReadStream(path.join(PARTS_DIR, p.file), { highWaterMark: 1 << 20 })) yield chunk;
    }
  }
  await pipeline(source, tap(raw, rawN), zlib.createGzip({ level: job.gzip_level || 6 }), tap(gzMd5, gzN), fs.createWriteStream(out));
  return { bytes: rawN.n, sha256: raw.digest('hex'), gz_bytes: gzN.n, md5: gzMd5.digest('hex') };
}

function r2Config() {
  const c = { key: process.env.R2_IMAGES_ACCESS_KEY_ID, secret: process.env.R2_IMAGES_SECRET_ACCESS_KEY, endpoint: process.env.R2_IMAGES_ENDPOINT };
  if (!c.key || !c.secret || !c.endpoint) throw new Error('R2_IMAGES_* env missing');
  const u = new URL(c.endpoint);
  if (u.protocol !== 'https:' || !/\.r2\.cloudflarestorage\.com$/.test(u.hostname)) throw new Error('R2 endpoint must be https://<account>.r2.cloudflarestorage.com');
  c.host = u.hostname;
  return c;
}

// Streamed SigV4 PutObject (UNSIGNED-PAYLOAD). IPv4 only: the scoped token's IP filter lists the box's IPv4 address.
function putFile(cfg, bucket, key, file, size, md5, headersIn) {
  if (bucket !== 'flovatar') throw new Error('bucket not allowed: ' + bucket);
  if (!KEY_RE.test(key)) throw new Error('key not allowed: ' + key);
  const amzDate = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const date = amzDate.slice(0, 8);
  const uri = '/' + bucket + '/' + key.split('/').map(encodeURIComponent).join('/');
  const headers = { ...headersIn, 'content-length': String(size), 'content-md5': Buffer.from(md5, 'hex').toString('base64'),
    host: cfg.host, 'x-amz-content-sha256': 'UNSIGNED-PAYLOAD', 'x-amz-date': amzDate };
  const names = Object.keys(headers).map(n => n.toLowerCase()).sort();
  const lower = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
  const canonical = ['PUT', uri, '', names.map(n => `${n}:${String(lower[n]).trim()}`).join('\n') + '\n', names.join(';'), 'UNSIGNED-PAYLOAD'].join('\n');
  const scope = `${date}/auto/s3/aws4_request`;
  const toSign = ['AWS4-HMAC-SHA256', amzDate, scope, crypto.createHash('sha256').update(canonical).digest('hex')].join('\n');
  const h = (k, s) => crypto.createHmac('sha256', k).update(s).digest();
  const kSig = h(h(h(h('AWS4' + cfg.secret, date), 'auto'), 's3'), 'aws4_request');
  lower.authorization = `AWS4-HMAC-SHA256 Credential=${cfg.key}/${scope}, SignedHeaders=${names.join(';')}, Signature=${crypto.createHmac('sha256', kSig).update(toSign).digest('hex')}`;
  return new Promise((resolve, reject) => {
    const req = https.request({ host: cfg.host, port: 443, method: 'PUT', path: uri, headers: lower, family: 4, timeout: 600000 }, res => {
      let data = '';
      res.on('data', d => { data += d; });
      res.on('end', () => {
        const etag = String(res.headers.etag || '').replace(/"/g, '');
        if (res.statusCode !== 200) return reject(new Error(`R2 PUT ${key}: HTTP ${res.statusCode} ${(data.match(/<Code>([^<]+)/) || [])[1] || ''}`));
        if (etag && etag !== md5) return reject(new Error(`R2 PUT ${key}: ETag ${etag} != md5 ${md5}`));
        resolve({ etag });
      });
    });
    req.on('timeout', () => req.destroy(new Error('R2 PUT timeout')));
    req.on('error', reject);
    fs.createReadStream(file).on('error', e => req.destroy(e)).pipe(req);
  });
}

async function processJob(site, job, r2) {
  const t0 = Date.now();
  const tmp = path.join(TMP_DIR, `${site.name}-${job.flow_id}-${job.hash.slice(0, 12)}.stl.gz`);
  try {
    const errs = await validateJob(site, job);
    if (errs.length) throw Object.assign(new Error('job rejected: ' + errs.join('; ')), { retry: false });
    const b = await build(job, tmp);
    if (b.bytes !== 84 + 50 * job.triangles) throw new Error(`built ${b.bytes} B, expected ${84 + 50 * job.triangles}`);
    const st = job.storage;
    await putFile(r2, st.bucket, st.key, tmp, b.gz_bytes, b.md5, {
      'content-type': st.content_type, 'content-encoding': st.content_encoding, 'cache-control': st.cache_control,
      'content-disposition': st.content_disposition,
      'x-amz-meta-parts-hash': job.hash, 'x-amz-meta-orig-size': String(b.bytes), 'x-amz-meta-orig-sha256': b.sha256,
    });
    const ms = Date.now() - t0;
    const r = await api(site, 'POST', `/api/stl-jobs/${job.id}/complete`, { hash: job.hash, triangles: job.triangles, bytes: b.bytes, sha256: b.sha256, gz_bytes: b.gz_bytes, build_ms: ms });
    log(r.status === 200 ? 'job-done' : 'job-complete-refused', { site: site.name, id: job.id, flow_id: job.flow_id, status: r.status,
      reply: r.json || r.text.slice(0, 200), ms, gzMB: +(b.gz_bytes / 1048576).toFixed(1), tris: job.triangles });
  } catch (e) {
    log('job-failed', { site: site.name, id: job.id, flow_id: job.flow_id, error: String(e.message || e).slice(0, 500) });
    try { await api(site, 'POST', `/api/stl-jobs/${job.id}/fail`, { error: String(e.message || e).slice(0, 3900), retry: e.retry !== false }); } catch { /* lease expires */ }
    throw e;
  } finally {
    await fsp.rm(tmp, { force: true });
  }
}

function siteError(site, e) {
  site.errors++;
  const wait = Math.min(900, 30 * 2 ** Math.min(site.errors, 5));
  site.backoffUntil = Date.now() + wait * 1000;
  log('site-error', { site: site.name, error: String(e.message || e).slice(0, 300), retryInS: wait });
}

// Prod first; testnet only when no prod site has work.
async function claimNext() {
  for (const group of [sites.filter(s => !s.testnet), sites.filter(s => s.testnet)]) {
    for (const site of group) {
      if (site.backoffUntil > Date.now()) continue;
      try {
        const r = await api(site, 'POST', '/api/stl-jobs/claim', {});
        if (r.status !== 200) throw new Error(`claim HTTP ${r.status} ${r.text.slice(0, 200)}`);
        site.errors = 0;
        if (r.json?.job) return { site, job: r.json.job };
      } catch (e) { siteError(site, e); }
    }
  }
  return null;
}

async function main() {
  if (!sites.length) { log('no-sites', { hint: 'no STL_WORKER_TOKEN_* in the environment' }); process.exit(2); }
  if (flag('--status')) {
    for (const s of sites) { const r = await api(s, 'GET', '/api/stl-jobs'); log('queue', { site: s.name, status: r.status, ...(r.json || { body: r.text.slice(0, 200) }) }); }
    return;
  }
  const r2 = r2Config();
  await fsp.mkdir(TMP_DIR, { recursive: true });
  for (const f of await fsp.readdir(TMP_DIR)) if (f.endsWith('.stl.gz')) await fsp.rm(path.join(TMP_DIR, f), { force: true });
  await loadManifest();
  log('start', { sites: sites.map(s => s.name), parts: Object.keys(manifest).length, partsDir: PARTS_DIR, maxLoad: MAX_LOAD, idleS: IDLE_S });
  let done = 0, errors = 0;
  while (!stopping) {
    const load = os.loadavg()[0];
    if (load > MAX_LOAD) { log('busy', { load, maxLoad: MAX_LOAD }); await sleep(60000); continue; }
    const next = await claimNext();
    if (!next) {
      if (flag('--exit-when-idle') || flag('--once')) break;
      await sleep(IDLE_S * 1000);
      continue;
    }
    try { await processJob(next.site, next.job, r2); errors = 0; } catch { errors++; await sleep(Math.min(900, 30 * 2 ** Math.min(errors, 5)) * 1000); }
    done++;
    if (flag('--once')) break;
  }
  log('exit', { jobs: done });
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  main().catch(e => { log('fatal', { error: String(e.stack || e).slice(0, 1000) }); process.exit(1); });
}
