# Verification · 2026-12-24

## Verified in execution environment
- Source packages: VLB original brand/Identity/Demo retrieved, byte hashes recorded in standards/SOURCES.md.
- AISTD source files read directly at fixed commit; both embedded official ZIP SHA256 match. No AISTD repo modification.
- Node v24.24.0, pnpm 11.25.0. Real lockfile. `make setup` frozen lock install succeeded; `make check` passed TypeScript 3 apps and Node VM checks (AISTD SHA, demo actions, reset, identity draft). `make build` builds independent apps. Identity generates 10 static language pages and index alias, strips JS chunks from output.
- Dependency audit initial Vite 7.3.1 showed high/critical; upgraded to Vite 7.3.8, actual `pnpm audit --audit-level=high` exit 0. One **low** esbuild 0.27.7 advisory remains (GHSA-g7r4-m6w7-qqqr, Windows dev server, patched 0.28.1 not in current Vite range). See qa/dependency-audit.json. Dev server loopback-only; do not expose it. Review upgrade when supported; no claim of vulnerability-free.
- YAML parse: compose, CI templates, workspace, OpenAPI. Not equal to Docker/Caddy runtime verification.
- Browser test uses built output via local Python HTTP server and route emulation (not real Caddy). Chromium 158.0.8127.0. Checked home pages at 1440/768/390/320, no horizontal overflow; actual simulated pipeline, release, Xfer retry, AISTD invalid name/CLI previews/doctor/empty/error/reset, 10 Identity route/language variants, no external requests or JS runtime errors. Screenshots desktop/mobile in qa/. No actual business operation or external login.
- Web initial JS ~63.46 kB gzip; Demo ~67.87 kB gzip (Vite build report, not measured transfer). Identity public pages no JS; shared CSS ~1.15 kB gzip. Source ZIP not a production runtime image.
- Existing source policy drafts unchanged; image assets replaced using original approved VLB brand pack.

## Pending
- Actual Caddy and Docker tools unavailable in execution environment; no Caddy validate/compose runtime, release deployment, DNS/TLS, real CI run, OAuth/Headplane/Google review, Umami requests, or real product repository integration.
- No full WCAG conformance claim: real representative screenshots viewed, QA further required for all screen states, contrast and keyboard paths.
- Legacy demo logic remains JS within React shell, no wholesale TS conversion; future incremental refactor optional. Identity source copy remains immutable draft HTML; React pre-render is build-time only.
- No remote commit/push or personal website migration. Release script not exercised against actual initialized Git repository; use only after user approves and creates repo.
- Reference CI accepts provider runner labels, action version tags and Woodpecker image tag; before real production CI confirm runner label, available tools and pinned approved digests/action SHAs. No production publishing workflow included.
