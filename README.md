<img src="src/browser/favicon.svg" alt="Pranic Diet logo" width="96" align="right">

# Pranic Diet

[![Site](https://github.com/sadhgurum/pranic-diet/actions/workflows/site.yml/badge.svg)](https://github.com/sadhgurum/pranic-diet/actions/workflows/site.yml)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-green.svg)](LICENSE)
[![Website](https://img.shields.io/badge/website-Pranic%20Diet-blue.svg)](https://sadhgurum.github.io/pranic-diet/)

Simple vegetarian recipes and food articles, inspired by Isha’s guidance on pranic food. Explore the collection in English or Russian, with recipes designed to take an hour or less.

**[Explore Pranic Diet](https://sadhgurum.github.io/pranic-diet/)**

Created by Isha volunteers. This is not an official Isha Foundation website.

## Explore the Collection

- Find recipes by category, search term or tags such as vegan and gluten-free.
- Choose India, Europe or Russia to find recipes suited to locally available ingredients and see suggested substitutes.
- Adjust servings to recalculate ingredient quantities.
- Read articles on food, ingredients and eating practices in English and Russian.

## Run Locally

You need Node.js 26 and npm.

```sh
npm install
npm run preview
```

Open [localhost:4321](http://localhost:4321). The preview rebuilds on the next request after a change; refresh the page to see it. If the port is busy, run `npm run preview -- --port 4322` instead.

Run the same checks used by CI with:

```sh
npm run check
```

This checks formatting, types, lint rules and test coverage, then builds the site. The site is built as static HTML with TypeScript and no UI framework.

## Contributing

Recipes and ingredients live in `content/recipes/` and `content/ingredients.ts`. Articles and pages live in `content/articles/` and `content/pages/`, with one Markdown file per language. Images live in `content/photos/`.

Use one JPEG cover per recipe or article, sized **1200 × 630 pixels**. Aim for under 150 KB and keep it under 200 KB where practical, while preserving image quality. Use the same cover for the page and its social preview.

The build checks content rules, including translations, recipe time, ingredient references and photos. Before making changes, see the [coding standards](docs/agents/coding-standards.md), [glossary](GLOSSARY.md) and [architecture decisions](docs/adr/).

The application is organised into `src/domain/` for shared rules, `src/build/` for generating the site and `src/browser/` for browser interactions and styles.

## Licence

[MIT](LICENSE).
