// Unit tests for the takeover layer + avatar overlay tool helpers: `node --test tests/js/*.test.mjs`
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {burstFrames, flovanTime, formatCountdown, formatFt, MIN_FRAME_MS, nextBurstDelay, safeHref} from '../../resources/js/standalone/takeover-core.mjs';
import {composeLayout, withSize} from '../../resources/js/standalone/pfp-core.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

test('Flovan time: FT = 5000 + (decimal year - 2000) * 2.5, 4 decimals', () => {
    const at = (s) => formatFt(new Date(s));
    assert.equal(at('2000-01-01T00:00:00Z'), '5000.0000');
    // reference values computed independently (Python, same formula); 365- and 366-day years
    assert.equal(at('2026-01-01T00:00:00Z'), '5065.0000');
    assert.equal(at('2026-04-15T06:00:00Z'), '5065.7140');
    assert.equal(at('2026-07-02T12:00:00Z'), '5066.2500');
    assert.equal(at('2027-03-01T17:00:00Z'), '5067.9090');
    assert.equal(at('2024-02-29T17:00:00Z'), '5060.4078');

    // leap year: Dec 31 2024 is day 366
    assert.ok(Math.abs(flovanTime(new Date('2025-01-01T00:00:00Z')) - 5062.5) < 1e-9);
});

test('countdown format never goes negative', () => {
    assert.equal(formatCountdown(-5000), '00:00:00');
    assert.equal(formatCountdown(59 * 1000), '00:00:59');
    assert.equal(formatCountdown((2 * 86400 + 4 * 3600 + 12 * 60 + 33) * 1000), '2d 04:12:33');
});

test('glitch bursts: every frame >= 340 ms (<= 3 changes / s, WCAG 2.3.1), at most 2 frames, hue only', () => {
    assert.ok(MIN_FRAME_MS >= 334);
    for (let i = 0; i < 2000; i++) {
        const frames = burstFrames(Math.random());
        assert.ok(frames.length >= 1 && frames.length <= 2);
        for (const f of frames) {
            assert.ok(f.ms >= MIN_FRAME_MS);
            for (const b of f.bands) assert.ok(b.hue >= 60 && b.hue <= 300 && b.height > 0);
        }
        // changes within any 1 s window: frame starts + final off
        let t = 0; const changes = [];
        for (const f of frames) { changes.push(t); t += f.ms; }
        changes.push(t);
        for (const c of changes) assert.ok(changes.filter((x) => x >= c && x < c + 1000).length <= 3);
    }
    assert.ok(nextBurstDelay(1, 2, () => 0) >= 8, 'bursts never closer than 8 s');
    assert.equal(nextBurstDelay(25, 70, () => 1), 70);
});

test('links from the runtime config: same-site paths or https only', () => {
    assert.equal(safeHref('/somewhere?x=1'), '/somewhere?x=1');
    assert.equal(safeHref('https://flovatar.com/x'), 'https://flovatar.com/x');
    for (const bad of ['javascript:alert(1)', 'data:text/html,x', '//evil.example', 'http://flovatar.com', ' /x', null]) assert.equal(safeHref(bad), null);
});

test('SVG gets explicit size for canvas drawing; export layouts', () => {
    assert.match(withSize('<svg viewBox="0 0 3000 3000"><g/></svg>'), /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" height="3000" width="3000" viewBox/);
    assert.equal(withSize('<svg width="10" height="10" xmlns="http://www.w3.org/2000/svg"></svg>'), '<svg width="10" height="10" xmlns="http://www.w3.org/2000/svg"></svg>');
    const sq = composeLayout(1080, 1080);
    assert.deepEqual([sq.ax, sq.ay, sq.as, sq.band], [0, 0, 1080, false]);
    const pt = composeLayout(1080, 1350);
    assert.equal(pt.as, 1080);
    assert.ok(pt.ay > 0 && pt.ay + pt.as < 1350 && pt.tagY > pt.ay + pt.as && pt.tagY < 1350 && pt.band);
});

test('the takeover layer never talks to a wallet and ships no copy', () => {
    for (const f of ['resources/js/standalone/takeover.js', 'resources/js/standalone/takeover-core.mjs']) {
        const src = fs.readFileSync(path.join(root, f), 'utf8').replace(/^\s*\/\/.*$/gm, '');
        for (const bad of ['fcl.', 'window.fcl', '@onflow', 'authenticate', 'currentUser', 'ensureLoginNonce', 'loadLoginNonce', 'createSignature', '/login', 'connectWallet', 'axios', "setAttribute('@click", "setAttribute('x-on:click", 'innerHTML', 'eval(']) {
            assert.ok(!src.includes(bad), `${f} must not contain ${bad}`);
        }
    }
    // the tool reads the connected address only from FCL's stored session (snapshot), never authenticate/sign
    const tool = fs.readFileSync(path.join(root, 'resources/js/standalone/pfp-tool.js'), 'utf8');
    for (const bad of ['authenticate(', 'authorization', 'mutate(', 'signUserMessage', 'createSignature', 'innerHTML']) assert.ok(!tool.includes(bad), `pfp-tool must not contain ${bad}`);
});
