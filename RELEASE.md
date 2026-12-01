# Production release runbook

## Scope and baseline

Initial release of the independent Thomas Filemon portfolio at https://thomasfilemon.github.io/. The existing IDX project at https://thomasfilemon.github.io/idx/ belongs to a different repository; do not change its source, Pages settings, backend, or deployment workflow.

Phase 4 baseline: commit 5fda2c6662f930d1ddfb125580b2786880e84b5b; workflow 46616976448 passed 20 browser tests, 64 automated accessibility combinations, static link and SEO validation, and dependency audit. The release preparation commit must pass fresh CI and artifact packaging before merge.

## Pre-release gate

1. Verify development head and passing CI, including the Pages artifact.
2. Review the development-to-main PR and obtain explicit owner production approval.
3. In this portfolio repository only, Settings → Pages → Build and deployment → Source: GitHub Actions. The project's root URL needs no custom domain or base path. Restrict the github-pages deployment environment to the main branch where available. Do not modify IDX settings.
4. Merge the approved PR into main. Never push changes directly to main without owner approval.

## Workflow

On main push (or manually dispatched main retry), CI installs exact dependencies, validates the normal build, audits dependencies, builds release output with PORTFOLIO_RELEASE=1, runs static validation and browser tests, and packages only dist. The deployment job is allowed only for this repository, main, and the approved event types, and requires successful validation. Only that job has Pages write and id-token permissions. No PR or development run can deploy. The deployment job verifies Pages settings and publishes the artifact already tested by the same run. No secrets, backend or paid hosting.

## Post-deploy checks

- Confirm main SHA, successful Actions deployment and Pages environment URL.
- Open https://thomasfilemon.github.io/ and /id/; verify navigation, both themes, case study links, and resume PDF.
- Check robots.txt, sitemap-index.xml, canonical/hreflang, and custom 404 from the actual deployed site.
- Confirm https://thomasfilemon.github.io/idx/ still opens independently; verify its links are not redirected to portfolio routes.
- Record any live verification limitation rather than assuming availability.

## Rollback

If a deployment fails before publishing, retain the previous deployed site; inspect the failing job, fix on development, and merge another approved PR. Re-run the main workflow only if the failure is transient and the exact SHA is approved.

For a regression after publishing, revert the relevant release commit through an approved PR, preserving the build/deployment workflow and a valid static artifact, then verify both URLs. For this first release there is no previous portfolio artifact: if immediate removal is necessary, unpublish only this portfolio repository's Pages site through its Settings → Pages, with owner approval, and verify IDX remains available. Do not force-push main or alter IDX.

## Known limitations

Automated WCAG checks are not a full accessibility certification; manual screen-reader testing and live Core Web Vitals have not been performed. CourtHost has no verified demonstration link or screenshot. Pasar Rau and additional unapproved case studies remain excluded. GitHub Pages source configuration and production availability are not yet verified.
