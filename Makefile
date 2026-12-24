install:
	npm ci
	
publish:
	npm publish --dry-run
	
make lint:
	npx oxlint && npx oxfmt --check
	
make lint-fix:
	npx oxfmt && npx oxlint --fix
