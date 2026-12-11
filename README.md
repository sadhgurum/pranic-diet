# Pranic Diet

Quick, simple vegetarian recipes in English and Russian, in the spirit of Isha's guidance on pranic food. Every recipe takes an hour or less and uses ingredients you can find in India, Europe or Russia.

**Site:** https://sadhgurum.github.io/pranic-diet/

Made by Isha volunteers. Not an official Isha Foundation site.

## Working on it

You need Node 26.

```sh
npm install
npm run preview   # builds and serves the site on http://localhost:4321
npm run check     # format, types, lint, tests and build: what CI runs
```

If port 4321 is busy, use `npm run preview -- --port 4322` and open `http://localhost:4322`.

Refresh the page after editing `src/` or `content/`. The preview rebuilds when it receives the next request after a change.

- `content/` is everything a reader sees:
  - `ingredients.ts` is the one shared Ingredient list.
  - `recipes/` holds one TypeScript file per Recipe; `red-lentil-soup.ts` is a good model.
  - `articles/` and `pages/` are Markdown, with one file per language.
  - `photos/` holds the Recipe photos.
- `src/domain/` holds the rules: quantities, scaling, tags and checks. `src/build/` turns content into HTML. `src/browser/` holds the small scripts and styles for the browser.
- [GLOSSARY.md](GLOSSARY.md) defines the terms, and [docs/adr/](docs/adr/) records the decisions. [docs/agents/coding-standards.md](docs/agents/coding-standards.md) sets the rules for the code.

The build refuses content that breaks a rule, such as a Recipe over 60 minutes, an unknown Ingredient or a missing photo, and lists every problem it finds.

### Adding a photo

Save photos as AVIF, at most 1200 px wide:

```sh
ffmpeg -i photo.jpg -vf "scale='trunc(min(1200,iw)/2)*2':-2" -c:v libsvtav1 -crf 36 -preset 4 \
  -pix_fmt yuv420p -still-picture 1 content/photos/<name>.avif
```

Then set `photo: "<name>.avif"` in the Recipe.

## Licence

[MIT](LICENSE).
