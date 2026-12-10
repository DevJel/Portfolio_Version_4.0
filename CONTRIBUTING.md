# Contributing to Portfolio V4

All changes belong in `DevJel/Portfolio_Version_4.0`; production branch: `main`.

## Before editing
- Read the root README and `docs/CONTENT-GUIDE.md`.
- Preserve the V4 monochrome direction and each project's distinct layout.
- Keep routing internal to V4 and use local approved artwork.
- Never publish secrets, customer data, private screenshots, or real authentication credentials.

## Adding a project
1. Create `showcase/<slug>/index.html`.
2. Add a unique title, description, canonical URL, Open Graph metadata, and favicon.
3. Add desktop and mobile artwork under `assets/project-covers/`.
4. Add the project card and carousel to `index.html`.
5. Update `README.md` and `sitemap.xml`.
6. Confirm Contact, Resume, back-to-introduction, and carousel controls work.
7. Run `node scripts/validate-site.mjs`.

## Quality expectations
Use semantic HTML, descriptive alt text, keyboard-operable controls, visible focus states, and responsive layouts. Do not add empty carousel slides or placeholder links. Keep previews static and clearly identify concepts that are not live products.

Use concise imperative commit messages. Do not rewrite shared production history without an explicit owner request.
