# V4 Content and Showcase Guide

## Design direction
The introduction uses a premium monochrome visual system. Each project page may have its own editorial layout, typography, composition, and tone while remaining part of the V4 experience.

## Each showcase page should include
- Project name and factual summary.
- Desktop and mobile project cover carousel.
- Project overview and key focus areas.
- Navigation back to the V4 introduction and selected work.
- Contact and resume actions.
- Clear distinction between a portfolio concept, a visual preview, and a live product.

## Media rules
- Store cover art in `assets/project-covers/`.
- Use descriptive filenames with `desktop` and `mobile` suffixes.
- Add meaningful image alt text.
- Optimize assets for web delivery.
- Sanitize preview documents; do not include credentials, private customer data, or authenticated sessions.

## Routing and metadata
Use `/showcase/<project-slug>/`. Keep internal navigation within V4. Use the canonical Pages hostname in canonical and Open Graph metadata until an owner-approved custom domain is configured. Update the root README and sitemap whenever routes change.
