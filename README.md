# Thomas Filemon — Personal Portfolio
Static bilingual portfolio. Node 24 and npm. Use development for changes; main is production and must not deploy without owner approval.

## Local setup
- npm ci
- npm run dev
- npm run check
- npm run build
- python3 scripts/check-static.py
- npx playwright install chromium
- npm test

Development builds set noindex and disallow crawling. To test production output, run the build, static checks and browser tests with PORTFOLIO_RELEASE=1; this does not deploy. Release builds have indexable pages, valid sitemap and a noindex 404.

The CI validates both build modes, npm security advisories, internal links, asset budgets, accessibility rules and desktop/mobile browser interactions. Screenshots are available in CI artifacts for manual inspection. No third-party runtime scripts or paid infrastructure.

Project content maintenance: see src/content/README.md. Replace the PDF only with the owner's approved public version. See PROJECT_SPEC.md and ROADMAP.md. Never modify the independent IDX application or generate a portfolio route under /idx/.

## Release
See [RELEASE.md](RELEASE.md) for approval, Pages configuration, verification and rollback. The Pages package is built and validated in CI; only the approved main branch can deploy.
