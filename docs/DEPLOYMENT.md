# V4 Static Deployment Guide

## Cloudflare Pages target
- Project: `jelvan-portfolio-introduction`
- Repository: `DevJel/Portfolio_Version_4.0`
- Production branch: `main`
- Framework preset: none / static HTML
- Build command: none
- Build output directory: repository root (`/`)
- Public Pages URL: https://jelvan-portfolio-introduction.pages.dev/

## Release checklist
1. Commit to `main` or merge an approved pull request.
2. Confirm the GitHub Actions **V4 static quality** workflow passes.
3. In Cloudflare Pages, verify a production deployment was created from the latest `main` commit.
4. Wait for deployment status to become successful.
5. Open the homepage and all nine routes in the root README.
6. Test Contact, Resume, carousels, responsive layouts, and the 404 page.

## Static output
Publish the repository root directly. Do not configure a framework build or point output to `dist`, `build`, or another folder. The `_headers` file defines response security and caching headers; `robots.txt` and `sitemap.xml` are served from the root.

## Rollback
Use Cloudflare Pages deployment history to roll back to a previously successful deployment. Do not rewrite Git history to perform a deployment rollback.

## Verification boundary
A green GitHub workflow validates repository contents only. It does not prove Cloudflare deployed that commit or that the public URL serves it. Record the deployed commit SHA from Cloudflare Pages when completing a release.
