# `@askkim/pwa-cloud-sync`

Optional cloud app-folder sync (Google Drive AppFolder / OneDrive AppRoot), delta chunking, rolling backups, and HTTP 403/507 quota circuit breaker for React/TypeScript PWAs.

- **Version:** `0.1.0-alpha.1` (Alpha V1)
- **Module ID:** `cloud-sync`
- **Default status:** `hidden`
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)
- **Source files:** 10 files under `src/plugin/`

## Notes

- Transport, delta chunking, rolling backups, and HTTP 403/507 quota circuit breaker are domain-agnostic.
- Parameterize the hardcoded file prefixes (`cp-delta-`, `cp-rolling-`) and OneDrive app folder label in `cloudAppFolderSync.ts` when adopting in other PWAs.
- Pairs with the generic sync interface in `@askkim/offline-pwa-engine`.

## Build & Verify

```bash
npm install
npm run verify
npm pack
```
