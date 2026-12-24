.PHONY: setup check build run-web run-demo run-identity build-web build-demo build-identity release audit
setup:
	pnpm install --frozen-lockfile
check:
	pnpm check
build:
	pnpm build
audit:
	pnpm audit --audit-level=high
run-web:
	pnpm dev:web
run-demo:
	pnpm dev:demo
run-identity:
	pnpm dev:identity
build-web:
	pnpm --filter @vlb/web build
build-demo:
	pnpm --filter @vlb/demo build
build-identity:
	pnpm --filter @vlb/identity build
release:
	node scripts/package-release.mjs $(APP) $(REF)
