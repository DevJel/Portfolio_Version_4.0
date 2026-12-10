# Changelog

Notable repository changes for Portfolio V4.

## V4 repository completion

- Consolidated the portfolio introduction and nine project showcase routes in this repository.
- Added local desktop and mobile project cover artwork and completed the project carousels.
- Added contact and resume navigation across the portfolio.
- Added page descriptions, canonical URLs, Open Graph metadata, and a V4 favicon.
- Added a custom 404 page, sitemap, robots policy, and Cloudflare Pages response headers.
- Expanded repository, content, deployment, contribution, and security documentation.
- Added a dependency-free static-site validator and GitHub Actions quality workflow.

## Contact and navigation alignment

- Added the shared V4 hamburger menu across the introduction and all nine public project pages.
- Routed project and homepage Contact actions to the dedicated V4 contact page.
- Recreated the legacy contact workflow in V4: form validation, hidden honeypot, private inquiry notification, visitor confirmation, and confirmation-only BCC.
- Added an isolated V4 SES mail relay and Pages Function rather than depending on the legacy portfolio Worker.
- Added deployment instructions for the V4 Pages service binding and SMTP secrets.
