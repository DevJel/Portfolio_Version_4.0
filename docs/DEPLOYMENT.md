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
5. Open the homepage, contact page, and all nine project routes in the root README.
6. Test Contact, Resume, carousels, responsive layouts, and the 404 page.

## Contact form service binding

The V4 contact page submits to the same-origin Pages Function at `/api/contact`. The function validates and bounds input, checks the request origin, uses a hidden honeypot field, sends the inquiry to `CONTACT_TO`, and sends a visitor confirmation. The visitor confirmation alone is BCC'd to `rjelvan@operavaglobal.com`; the private inquiry notification is not BCC'd.

The Pages Function requires these bindings in the V4 Cloudflare account:

- Service binding name: `MAILER`
- Service target: `jelvan-portfolio-v4-mailer` (the dedicated SES mail relay)
- Variable: `CONTACT_TO=hello@work.jelvan.pro`

The V4 repository now contains an isolated mail relay in `worker/mailer.js` and `worker/smtp.js`. Deploy it in the same Cloudflare account as the Pages project using `wrangler.mailer.jsonc`. Service bindings are account-scoped, so do not point the V4 Pages Function at the old portfolio account's Worker. Store SES SMTP credentials as Worker secrets; never put credentials in this repository. The relay only allows the expected inquiry plus visitor-confirmation pair.

Deploy the mail relay from the repository root:

```bash
npx wrangler deploy --config wrangler.mailer.jsonc
npx wrangler secret put SES_SMTP_HOST --config wrangler.mailer.jsonc
npx wrangler secret put SES_SMTP_PORT --config wrangler.mailer.jsonc
npx wrangler secret put SES_SMTP_USERNAME --config wrangler.mailer.jsonc
npx wrangler secret put SES_SMTP_PASSWORD --config wrangler.mailer.jsonc
```

Enter each SES value only at the interactive secret prompt. Do not commit a `.dev.vars` file or put credentials in `wrangler*.jsonc`.

After configuring the binding, send a real test from `/contact/` and confirm both messages are delivered. Do not report the form as production-ready until this test succeeds.

## Static output
Publish the repository root directly. Do not configure a framework build or point output to `dist`, `build`, or another folder. The `_headers` file defines response security and caching headers; `robots.txt` and `sitemap.xml` are served from the root.

## Rollback
Use Cloudflare Pages deployment history to roll back to a previously successful deployment. Do not rewrite Git history to perform a deployment rollback.

## Verification boundary
A green GitHub workflow validates repository contents only. It does not prove Cloudflare deployed that commit or that the public URL serves it. Record the deployed commit SHA from Cloudflare Pages when completing a release.
