# Jelvan Ricolcol — Portfolio Version 4.0

Premium black-and-white portfolio introduction and independent project showcase pages. This repository is the V4 source of truth for the portfolio introduction, navigation, project pages, cover carousels, contact actions, and resume access.

## Main experience

- Root homepage: `index.html`
- Nine featured project cards, each with a manually navigable cover carousel.
- Contact action: `mailto:rjelvan.bdm@operavaglobal.com`
- Resume: `/Jelvan_Ricolcol_Resume.pdf`
- Every project card routes to its own V4 showcase page. No homepage or showcase navigation points to the older `portfolio.jelvan.pro` portfolio.

## Project showcase routes

| Project | V4 route |
|---|---|
| LeadMASTER | [`/showcase/leadmaster/`](./showcase/leadmaster/) |
| PROCTORAVA | [`/showcase/proctorava/`](./showcase/proctorava/) |
| Jels Kitchenwares | [`/showcase/jels-kitchenwares/`](./showcase/jels-kitchenwares/) |
| HR Information System | [`/showcase/hr-information-system/`](./showcase/hr-information-system/) |
| Master AI — Multi-Agent Workspace | [`/showcase/master-ai/`](./showcase/master-ai/) |
| Knowledge Center System | [`/showcase/knowledge-center/`](./showcase/knowledge-center/) |
| BOLEKpad — Personal Workspace | [`/showcase/bolekpad/`](./showcase/bolekpad/) |
| Online Printing Store | [`/showcase/online-printing-store/`](./showcase/online-printing-store/) |
| Developers Playground — DevAI | [`/showcase/developers-playground/`](./showcase/developers-playground/) |

Each route has its own visual treatment, project overview, cover carousel, and Contact / Resume actions. Live product links are included only where a product destination is known. Project cover artwork and preview assets are stored within this V4 repository.

## Repository structure

```text
index.html
Jelvan_Ricolcol_Resume.pdf
assets/
  project-covers/  # V4-local desktop and mobile project cover artwork
  Bolekpad-Mac-Screen.html
  Discovery-Mac-Screen.html
  Jelhr-Mac-Screen.html
  Jels-Kitchenwares-Mac-Screen.html
  Leadmaster-Mac-Screen.html
  Xcoder-Mac-Screen.html
showcase/
  leadmaster/index.html
  proctorava/index.html
  jels-kitchenwares/index.html
  hr-information-system/index.html
  master-ai/index.html
  knowledge-center/index.html
  bolekpad/index.html
  online-printing-store/index.html
  developers-playground/index.html
```

## Showcase limitations

- Showcase pages are portfolio presentations. They do not imply that every illustrated feature is currently available in a live production environment.
- Embedded dashboard screens are visual previews; they do not connect to production APIs or databases.
- No production secrets, customer records, or authentication credentials belong in this repository.

## Run locally

Open `index.html` or any `showcase/<project>/index.html`. The site is static HTML and requires no build process.

## Production references

- V4 Pages site: [https://jelvan-portfolio-introduction.pages.dev](https://jelvan-portfolio-introduction.pages.dev)
- V4 repository: [https://github.com/DevJel/Portfolio_Version_4.0](https://github.com/DevJel/Portfolio_Version_4.0)

## Updating

Keep all V4 introduction and showcase changes in this repository. Update project preview media only with approved, sanitized assets. Do not move these V4 routes or homepage changes into another portfolio repository.
