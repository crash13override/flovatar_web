# STL worker (agent box)

Builds the Flovatar 3D-printable STLs on FlovatarAgent instead of the web server (KB `notes/stl-service.md`, "Agent worker").

- The site (`STL_REMOTE=true`) keeps deciding what an STL is made of (`FlovatarStlBuilder::plan`) and writes
  `stl_jobs` rows instead of building. It only needs `manifest.json` in `STL_PARTS_PATH`, not the .tri files.
- `stl-worker.mjs` (node >= 20, no dependencies) claims a job from `/api/stl-jobs/claim` (bearer = the site's
  `RENDER_WORKER_TOKEN`), checks every part against its own `~/stl-parts/manifest.json` (same sha256 + triangle count,
  file size = tris x 50), concatenates header + parts, gzips, PUTs `[testnet/]flovatar/stl/{id}.stl` to R2 with the
  scoped images token (Content-MD5, metadata parts-hash / orig-size / orig-sha256) and reports to `/complete`.
  The site HEADs the object and records it only if size and metadata match.
- Prod first, testnet only when prod has nothing. One build at a time, nice 15, idle I/O.

## Install (user `forge` on FlovatarAgent, no root: linger is on)
```
mkdir -p ~/stl-worker ~/.config/flovatar-stl ~/.config/systemd/user
cp stl-worker.mjs ~/stl-worker/ && cp flovatar-stl-worker.service ~/.config/systemd/user/
# ~/.config/flovatar-stl/worker.env (0600): R2_IMAGES_ACCESS_KEY_ID/SECRET_ACCESS_KEY/ENDPOINT,
#   STL_WORKER_TOKEN_FLOVATAR, STL_WORKER_TOKEN_TESTNET_FLOVATAR
systemctl --user daemon-reload && systemctl --user enable --now flovatar-stl-worker
journalctl --user -u flovatar-stl-worker -o cat -f
```
Queue status: `node ~/stl-worker/stl-worker.mjs --status` (with the env loaded) or `GET /api/stl-jobs`.

## New 3D parts
Convert on the Mac (`php artisan stl:parts --from=<HighPoly dir>` in a flovatar-web checkout with `STL_PARTS_PATH`
pointing at the parts dir), then copy the new .tri files + `manifest.json` to FlovatarAgent `~/stl-parts/` FIRST and
`manifest.json` to FlovatarWeb `STL_PARTS_PATH` second (the worker refuses parts whose version it doesn't have, and the
job is retried), then `stl:generate --incomplete` / `--stale`.
