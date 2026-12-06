# Rollback Guide (`v1.0.2` -> `v1.0.0` or `v1.0.1`)

The previously live `v1.0.0` commit (`b80af0714ffcc78a208a36309c00e6b646abfe7b`) and local `v1.0.1` checkpoint (`fc7f800459b8ac753fe41c04eaf0e5d0513d3756`) remain intact and untouched in Git.

1. Checkout `v1.0.0` (or `v1.0.1`) in a clean temporary worktree or clone:
   ```powershell
   git worktree add ../manga-rollback v1.0.0
   cd ../manga-rollback
   npm.cmd run build
   ```
2. Verify `dist/` reproduces the `v1.0.0` manifest (`56` files, `1,229,290` bytes).
3. Package `dist/` contents using forward-slash POSIX paths (`index.html`, `en/`, `ru/`, `kk/`, `assets/`) — never nesting `/dist/`.
4. Open InfinityFree File Manager (`filemanager.ai` -> `/htdocs/`), preserve `.htaccess` (`173 B`, `AddType text/javascript .mjs` + HTTPS redirect), upload & extract the rollback archive cleanly, remove the `.zip` archive, and remove `/htdocs/assets/page-motion.mjs` if rolling back to `v1.0.0`/`v1.0.1`.
5. Re-verify `https://anuar-portfolio.infinityfreeapp.com/en/`, `/ru/`, `/kk/`, `/assets/bubble-physics.mjs` MIME header (`text/javascript`), console cleanliness, and rollback `404` behavior.
