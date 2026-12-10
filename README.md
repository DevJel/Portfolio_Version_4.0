# Jelvan Ricolcol — Portfolio V4

Premium black-and-white portfolio introduction and independent project showcases. **This repository is the source of truth for Version 4.0.** All V4 homepage, route, artwork, resume, and documentation changes belong in this repository.

- **Live site:** https://jelvan-portfolio-introduction.pages.dev/
- **Repository:** https://github.com/DevJel/Portfolio_Version_4.0
- **Production branch:** `main`
- **Contact page:** [/contact/](https://jelvan-portfolio-introduction.pages.dev/contact/)
- **Direct email:** [rjelvan.bdm@operavaglobal.com](mailto:rjelvan.bdm@operavaglobal.com)
- **Resume:** [Jelvan_Ricolcol_Resume.pdf](./Jelvan_Ricolcol_Resume.pdf)

## Experience

- Responsive, premium monochrome introduction page.
- Nine selected project cards, each with a manually navigable desktop/mobile cover carousel.
- Nine dedicated internal V4 project routes.
- Global accessible hamburger menu on the introduction and all project showcases.
- Dedicated contact page with validated inquiry form, automatic visitor confirmation, private inquiry delivery, honeypot protection, and direct email/social links.
- Contact and resume actions available from the global menu and contact page.
- Local project artwork and static preview documents; no dependency on the legacy portfolio for routing or cover images.
- Page descriptions, canonical URLs, Open Graph metadata, custom favicon, 404 page, sitemap, robots policy, and Cloudflare Pages response headers.

## Project routes

| # | Project | Route |
|---:|---|---|
| 01 | LeadMASTER | [/showcase/leadmaster/](./showcase/leadmaster/) |
| 02 | PROCTORAVA | [/showcase/proctorava/](./showcase/proctorava/) |
| 03 | Jels Kitchenwares | [/showcase/jels-kitchenwares/](./showcase/jels-kitchenwares/) |
| 04 | HR Information System | [/showcase/hr-information-system/](./showcase/hr-information-system/) |
| 05 | Master AI — Multi-Agent Workspace | [/showcase/master-ai/](./showcase/master-ai/) |
| 06 | Knowledge Center System | [/showcase/knowledge-center/](./showcase/knowledge-center/) |
| 07 | BOLEKpad — Personal Workspace | [/showcase/bolekpad/](./showcase/bolekpad/) |
| 08 | Online Printing Store | [/showcase/online-printing-store/](./showcase/online-printing-store/) |
| 09 | Developers Playground — DevAI | [/showcase/developers-playground/](./showcase/developers-playground/) |

## Repository structure

```text
.
├── index.html
├── 404.html
├── Jelvan_Ricolcol_Resume.pdf
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── _headers
├── assets/
│   ├── v4-navigation.css / v4-navigation.js\n│   ├── v4-contact.css / v4-contact.js\n│   ├── project-covers/       # V4-local desktop/mobile artwork
│   └── *-Mac-Screen.html     # Static visual preview documents
├── showcase/                 # Nine independent project pages
├── docs/
│   ├── CONTENT-GUIDE.md
│   └── DEPLOYMENT.md
├── scripts/validate-site.mjs
├── .github/workflows/quality.yml
├── CONTRIBUTING.md
└── SECURITY.md
```

## Run locally

No package manager, framework build, or runtime service is required. Open `index.html` directly, or serve the repository root:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/.

## Quality checks

Run the dependency-free Node.js validator:

```bash
node scripts/validate-site.mjs
```

GitHub Actions runs this check on pushes and pull requests targeting `main`.

## Deployment

Cloudflare Pages should publish the repository root directly:

- Project: `jelvan-portfolio-introduction`
- Repository: `DevJel/Portfolio_Version_4.0`
- Production branch: `main`
- Framework preset: none / static HTML
- Build command: none
- Build output directory: repository root

The Pages Functions contact endpoint uses a Cloudflare service binding named `MAILER` and the `CONTACT_TO` variable. Configure the service binding to the SES mailer Worker in the same Cloudflare account. See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md). A successful GitHub commit or workflow does not prove Cloudflare has deployed it; verify the deployed commit SHA in Cloudflare Pages.

## Presentation and privacy

- Showcase pages are portfolio presentations. They do not imply every illustrated feature is available in a live production environment.
- Static HTML previews do not connect to production APIs, accounts, or databases.
- Do not commit API keys, passwords, tokens, customer records, private screenshots, or production credentials.
- Login and dashboard imagery must remain sanitized, non-functional presentation material.
- Only approved, privacy-safe project assets may be published.

## V4 maintenance rules

- **V4 only:** make these changes in `DevJel/Portfolio_Version_4.0`.
- Keep navigation and project-card destinations within this V4 site.
- Do not redirect project routes to the older portfolio.
- Keep project cover artwork self-contained under `assets/`.
- Update this README and `sitemap.xml` when adding or renaming a project.
- No license is declared. Do not assume the contents are licensed for reuse.
