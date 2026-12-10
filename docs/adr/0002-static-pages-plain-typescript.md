# Static pages from a plain TypeScript build script, no framework

The site is hosted on GitHub Pages with no backend. We considered a single-page app loading all Recipes as JSON (least code, but poor indexing and link previews) and a framework such as Astro or Hugo (more machinery than the site needs). We chose a small TypeScript build script that renders one static HTML page per Recipe and Article per Language, plus a small browser script for search, filters, Region selection and the Servings calculator, so every Recipe has a real, shareable, indexable URL without adopting a framework.
