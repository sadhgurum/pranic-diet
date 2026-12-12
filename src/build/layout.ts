import { SITE_NAME, STRINGS } from "../domain/strings.ts";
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
  readonly photo?: string | undefined;
}

/** The URL of a site path, e.g. "assets/site.css". */
export const siteUrl = (site: Site, path: string): string =>
  `${site.base}${path}`;

/** The URL of a page path in a Language. */
export const pageUrl = (site: Site, language: Language, path: string): string =>
  siteUrl(site, `${language}/${path}`);

export const addedDate = (context: PageContext, file: string): SafeHtml => {
  const { site, language } = context;
  const timestamp = site.addedDates.get(file);
  if (timestamp === undefined) return html``;
  const date = new Date(timestamp);
  const visible = new Intl.DateTimeFormat(
    language === "ru" ? "ru-RU" : "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    },
  ).format(date);
  return html`<time class="content-date" datetime="${date.toISOString().slice(0, 10)}">${visible}</time>`;
};

const chevronDown = html`<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
  <path d="m2.5 4.5 3.5 3.5 3.5-3.5"/>
</svg>`;

export const choicePicker = ({
  className,
  label,
  choices,
  hidden = false,
}: {
  readonly className: string;
  readonly label: string;
  readonly choices: readonly {
    readonly value: string;
    readonly label: string;
  }[];
  readonly hidden?: boolean;
}): SafeHtml =>
  html`<details class="${className}"${hidden ? html` hidden` : ""}>
    <summary>
      <span class="visually-hidden">${label}</span>
      <span data-choice-label>${choices[0]?.label ?? ""}</span>
      ${chevronDown}
    </summary>
    <ul class="picker-options" role="list">
      ${choices.map(
        (choice, index) =>
          html`<li><button class="picker-option" type="button" value="${choice.value}" aria-pressed="${String(index === 0)}">${choice.label}</button></li>`,
      )}
    </ul>
  </details>`;

const regionPicker = (language: Language): SafeHtml => {
  const strings = STRINGS[language];
  return choicePicker({
    className: "region-picker",
    label: strings.region,
    choices: [
      { value: "all", label: strings.allRegions },
      ...REGIONS.map((region) => ({
        value: region,
        label: strings.regions[region],
      })),
    ],
  });
};

const languagePicker = (context: PageContext): SafeHtml => {
  const { language, path, site } = context;
  const strings = STRINGS[language];
  return html`<details class="language-picker">
    <summary aria-label="${strings.chooseLanguage} (${strings.languageName})">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <ellipse cx="12" cy="12" rx="4" ry="9"/>
        <path d="M3 12h18"/>
      </svg>
      <span>${language.toUpperCase()}</span>
      ${chevronDown}
    </summary>
    <ul class="picker-options" role="list">
      ${LANGUAGES.map(
        (option) =>
          html`<li><a class="picker-option" data-language-link="${option}" hreflang="${option}" lang="${option}" href="${pageUrl(site, option, path)}"${option === language ? html` aria-current="page"` : ""}>${STRINGS[option].languageName}</a></li>`,
      )}
    </ul>
  </details>`;
};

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
      <a class="brand" lang="en" href="${pageUrl(site, language, "")}">
        <img src="${siteUrl(site, "assets/favicon.svg")}" alt="" width="32" height="32">
        ${SITE_NAME}
      </a>
      <nav class="main-nav" aria-label="${SITE_NAME}">
        ${link("recipes/", strings.nav.recipes)}
        ${link("articles/", strings.nav.articles)}
        ${link("about/", strings.nav.about)}
      </nav>
      <div class="header-tools">${regionPicker(language)}${languagePicker(context)}</div>
    </div>
  </header>`;
};

const footer = (context: PageContext): SafeHtml => {
  const strings = STRINGS[context.language];
  return html`<footer class="site-footer">
    <div class="container">
      <p class="footer-name" lang="en">${SITE_NAME}</p>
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

/** Metadata shared by regular pages and the language-selecting root page. */
export const socialMetadata = ({
  site,
  title,
  description,
  path,
  photo = "site-preview.jpg",
}: {
  readonly site: Site;
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly photo?: string | undefined;
}): SafeHtml => {
  const url = `https://sadhgurum.github.io${siteUrl(site, path)}`;
  const image = `https://sadhgurum.github.io${siteUrl(site, `photos/${photo}`)}`;
  return html`<meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  ${site.photos.includes(photo) ? html`<meta property="og:image" content="${image}">` : ""}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  ${site.photos.includes(photo) ? html`<meta name="twitter:image" content="${image}">` : ""}`;
};

/** A complete HTML document for a page. */
export const layout = (context: PageContext, content: PageContent): string => {
  const { site, language } = context;
  const title =
    content.title === SITE_NAME
      ? content.title
      : `${content.title} · ${SITE_NAME}`;
  return `<!DOCTYPE html>\n${
    html`<html lang="${language}" data-base="${site.base}" data-language="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  ${socialMetadata({ site, title, description: content.description, path: `${language}/${context.path}`, photo: content.photo })}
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
