# Jelvan Ricolcol — Portfolio V4

Premium black-and-white portfolio introduction and independent project showcases. **This repository is the source of truth for Version 4.0.** All V4 homepage, routes, menu, contact experience, artwork, resume access, and documentation changes belong here.

- **Live site:** https://jelvan-portfolio-introduction.pages.dev/
- **Repository:** https://github.com/DevJel/Portfolio_Version_4.0
- **Production branch:** `main`
- **Contact page:** [/contact/](https://jelvan-portfolio-introduction.pages.dev/contact/)
- **Direct email:** [rjelvan.bdm@operavaglobal.com](mailto:rjelvan.bdm@operavaglobal.com)
- **Resume:** [Jelvan_Ricolcol_Resume.pdf](./Jelvan_Ricolcol_Resume.pdf)

## Experience

- Responsive, premium monochrome introduction page.
- Nine selected project cards with manual desktop/mobile cover carousels.
- Nine dedicated internal V4 project showcase routes.
- Shared, accessible hamburger menu on the introduction and every project showcase.
- Dedicated contact page with validated message form, visitor confirmation email, private inquiry delivery, honeypot protection, and direct email/social links.
- Contact and resume actions available through the shared menu.
- Local project artwork and static preview documents; no dependency on the legacy portfolio for routing or cover imagery.
- SEO descriptions, canonical URLs, Open Graph metadata, favicon, custom 404, sitemap, robots policy, and Cloudflare Pages response headers.

## Routes

| Page | Route |
|---|---|
| Introduction | [/](/) |
| Contact | [/contact/](/contact/) |
| LeadMASTER | [/showcase/leadmaster/](/showcase/leadmaster/) |
| PROCTORAVA | [/showcase/proctorava/](/showcase/proctorava/) |
| Jels Kitchenwares | [/showcase/jels-kitchenwares/](/showcase/jels-kitchenwares/) |
| HR Information System | [/showcase/hr-information-system/](/showcase/hr-information-system/) |
| Master AI — Multi-Agent Workspace | [/showcase/master-ai/](/showcase/master-ai/) |
| Knowledge Center System | [/showcase/knowledge-center/](/showcase/knowledge-center/) |
| BOLEKpad — Personal Workspace | [/showcase/bolekpad/](/showcase/bolekpad/) |
| Online Printing Store | [/showcase/online-printing-store/](/showcase/online-printing-store/) |
| Developers Playground — DevAI | [/showcase/developers-playground/](/showcase/developers-playground/) |

## Repository structure

```text
.
├── index.html
├── contact/index.html
├── functions/api/contact.js
├── worker/
│   ├── mailer.js
│   └── smtp.js
├── wrangler.jsonc
├── wrangler.mailer.jsonc
├── 404.html
├── Jelvan_Ricolcol_Resume.pdf
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── _headers
├── assets/
│   ├── v4-navigation.css
│   ├── v4-navigation.js
│   ├── v4-contact.css
│   ├── v4-contact.js
│   ├── project-covers/
│   └── *-Mac-Screen.html
├── showcase/                 # Nine project showcase pages
├── docs/
│   ├── CONTENT-GUIDE.md
│   └── DEPLOYMENT.md
├── scripts/validate-site.mjs
├── .github/workflows/quality.yml
├── CONTRIBUTING.md
├── SECURITY.md
└── CHANGELOG.md
```

## Run locally

Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/. The contact submission endpoint and SES mail relay require Cloudflare bindings and secrets, so local static preview does not send email by itself.

## Quality checks

Run the dependency-free static-site validator:

```bash
node scripts/validate-site.mjs
```

GitHub Actions runs this check on pushes and pull requests targeting `main`.

## Contact delivery architecture

The V4 contact form posts to the same-origin Pages Function at `/api/contact`. The function validates and bounds input, checks the request origin, filters honeypot submissions, sends the inquiry to `hello@work.jelvan.pro`, and sends a visitor confirmation. Only the visitor confirmation is BCC'd to `rjelvan@operavaglobal.com`; the private inquiry notification is not BCC'd.

Email delivery uses the dedicated `jelvan-portfolio-v4-mailer` Worker in `worker/`. It uses the SMTP implementation transferred from the legacy contact flow, but has a separate V4 Worker name and its own Cloudflare secrets. SES SMTP credentials are never stored in Git.

## Deployment

Cloudflare Pages project: `jelvan-portfolio-introduction`, connected to this repository's `main` branch. The site is static HTML with no framework build command; publish the repository root. The Pages Functions contact endpoint requires a `MAILER` service binding to `jelvan-portfolio-v4-mailer` and `CONTACT_TO=hello@work.jelvan.pro`.

Deploy the mailer and configure its secrets in the **same Cloudflare account as the V4 Pages project**. Follow [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md). A successful GitHub commit or workflow does not prove Cloudflare has deployed it; verify the latest deployment SHA in Cloudflare Pages.

## Presentation and privacy

- Showcase pages are portfolio presentations. They do not imply every illustrated feature is available in a live production environment.
- Static HTML previews do not connect to production APIs, accounts, or databases.
- Never commit API keys, passwords, SMTP credentials, customer records, or private screenshots.
- Login and dashboard imagery must remain sanitized, non-functional presentation material.
- No reuse license is declared; do not assume the contents are licensed for reuse.

## V4 maintenance rules

- **V4 only:** make changes in `DevJel/Portfolio_Version_4.0`.
- Keep all navigation and project-card destinations inside the V4 site.
- Do not redirect project routes to the legacy portfolio.
- Keep cover artwork self-contained under `assets/`.
- Update this README and `sitemap.xml` when routes change.

---

**Repository visibility:** Public  
**GitHub repository:** [DevJel/Portfolio_Version_4.0](https://github.com/DevJel/Portfolio_Version_4.0)
