import { STRINGS } from "../domain/strings.ts";
import type { Language } from "../domain/types.ts";
import { LANGUAGES, REGIONS } from "../domain/types.ts";
import type { SafeHtml } from "./html.ts";
import { html } from "./html.ts";
import type { Site } from "./model.ts";

/** Where a page is rendered: its Site, Language and Language-neutral path. */
export interface PageContext {
  readonly site: Site;
  readonly language: Language;
  /** E.g. "" for home, "recipes/beet-salad/" for a Recipe. */
  readonly path: string;
}

export interface PageContent {
  readonly title: string;
  readonly description: string;
  readonly body: SafeHtml;
}

/** The URL of a site path, e.g. "assets/site.css". */
export const siteUrl = (site: Site, path: string): string =>
  `${site.base}${path}`;

/** The URL of a page path in a Language. */
export const pageUrl = (site: Site, language: Language, path: string): string =>
  siteUrl(site, `${language}/${path}`);

const regionPicker = (language: Language): SafeHtml => {
  const strings = STRINGS[language];
  return html`<label class="region-picker">
    <span class="visually-hidden">${strings.region}</span>
    <select data-region-select aria-label="${strings.region}">
      <option value="all">${strings.allRegions}</option>
      ${REGIONS.map(
        (region) =>
          html`<option value="${region}">${strings.regions[region]}</option>`,
      )}
    </select>
  </label>`;
};

const languageLinks = (context: PageContext): SafeHtml[] =>
  LANGUAGES.filter((other) => other !== context.language).map(
    (other) =>
      html`<a class="language-link" data-language-link="${other}" hreflang="${other}" lang="${other}" href="${pageUrl(context.site, other, context.path)}">${STRINGS[other].languageName}</a>`,
  );

const header = (context: PageContext): SafeHtml => {
  const { site, language } = context;
  const strings = STRINGS[language];
  const link = (path: string, label: string): SafeHtml => {
    if (context.path === path) {
      return html`<a href="${pageUrl(site, language, path)}" aria-current="page">${label}</a>`;
    }
    const inSection =
      context.path.startsWith(path) ||
      (path === "recipes/" && context.path.startsWith("categories/"));
    return html`<a href="${pageUrl(site, language, path)}"${inSection ? html` aria-current="location"` : ""}>${label}</a>`;
  };
  return html`<header class="site-header">
    <div class="container header-row">
      <a class="brand" href="${pageUrl(site, language, "")}">${strings.siteName}</a>
      <nav class="main-nav" aria-label="${strings.siteName}">
        ${link("recipes/", strings.nav.recipes)}
        ${link("articles/", strings.nav.articles)}
        ${link("about/", strings.nav.about)}
      </nav>
      <div class="header-tools">${regionPicker(language)}${languageLinks(context)}</div>
    </div>
  </header>`;
};

const footer = (context: PageContext): SafeHtml => {
  const strings = STRINGS[context.language];
  return html`<footer class="site-footer">
    <div class="container">
      <p class="footer-name">${strings.siteName}</p>
      <p>${strings.footerMadeBy}</p>
      <p>${strings.footerLicence} <a href="https://github.com/sadhgurum/pranic-diet">GitHub</a></p>
    </div>
  </footer>`;
};

const alternates = (context: PageContext): SafeHtml[] =>
  LANGUAGES.map(
    (language) =>
      html`<link rel="alternate" hreflang="${language}" href="${pageUrl(context.site, language, context.path)}">`,
  );

/** A complete HTML document for a page. */
export const layout = (context: PageContext, content: PageContent): string => {
  const { site, language } = context;
  const strings = STRINGS[language];
  const title =
    content.title === strings.siteName
      ? content.title
      : `${content.title} · ${strings.siteName}`;
  return `<!DOCTYPE html>\n${
    html`<html lang="${language}" data-base="${site.base}" data-language="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${content.description}">
  ${alternates(context)}
  <link rel="icon" href="${siteUrl(site, "assets/favicon.svg")}" type="image/svg+xml">
  <link rel="stylesheet" href="${siteUrl(site, "assets/site.css")}">
  <script type="module" src="${siteUrl(site, "assets/site.js")}"></script>
</head>
<body>
  <a class="skip-link" href="#main">${language === "ru" ? "К содержанию" : "Skip to content"}</a>
  ${header(context)}
  <main id="main">${content.body}</main>
  ${footer(context)}
</body>
</html>`.value
  }\n`;
};
