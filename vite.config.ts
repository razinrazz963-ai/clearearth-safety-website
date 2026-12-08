import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite';
import {
  FAQS,
  ROUTES_SEO,
  SITE_URL,
  absoluteUrl,
  buildHeadMeta,
  buildRouteJsonLd,
  buildSiteJsonLd,
  getRouteSeo,
} from './src/data/seo.ts';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// JSON inside <script> must not be able to close the tag.
const jsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

const renderHead = (path: string) => {
  const route = getRouteSeo(path);
  return [
    `<title>${esc(route.title)}</title>`,
    `<link rel="canonical" href="${absoluteUrl(route.path)}" />`,
    ...buildHeadMeta(route.path).map((m) => `<meta ${m.attr}="${m.key}" content="${esc(m.content)}" />`),
    `<script type="application/ld+json" id="site-jsonld">${jsonForScript(buildSiteJsonLd())}</script>`,
    `<script type="application/ld+json" id="route-jsonld">${jsonForScript(buildRouteJsonLd(route.path))}</script>`,
  ].join('\n    ');
};

// Plain-HTML summary for crawlers and AI agents that do not run JavaScript.
const renderNoscript = (path: string) => {
  const route = getRouteSeo(path);
  const links = ROUTES_SEO.map((r) => `<li><a href="${r.path}">${esc(r.breadcrumb)}</a></li>`).join('');
  const faq =
    route.path === '/'
      ? `<h2>Frequently Asked Questions</h2>${FAQS.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}`
      : '';
  return `<noscript><main><h1>${esc(route.title)}</h1><p>${esc(route.description)}</p>${faq}<nav><ul>${links}</ul></nav><p>ClearEarth Safety Consultancy LLC, Al Satwa, Dubai, UAE. Tel: +971 52 484 8216 / +971 54 1539 115. Email: clearearthsafety@gmail.com</p></main></noscript>`;
};

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const NOSCRIPT_BLOCK = /<!--noscript:start-->[\s\S]*?<!--noscript:end-->/;

const applyRoute = (html: string, path: string) =>
  html
    .replace(SEO_BLOCK, `<!--seo:start-->\n    ${renderHead(path)}\n    <!--seo:end-->`)
    .replace(NOSCRIPT_BLOCK, `<!--noscript:start-->${renderNoscript(path)}<!--noscript:end-->`);

const seoPlugin = (): Plugin => {
  let config: ResolvedConfig;
  return {
    name: 'clearearth-seo',
    configResolved(c) {
      config = c;
    },
    transformIndexHtml(html) {
      return applyRoute(html, '/');
    },
    closeBundle() {
      if (config.command !== 'build') return;
      const outDir = resolve(config.root, config.build.outDir);
      const base = readFileSync(resolve(outDir, 'index.html'), 'utf-8');

      // One static HTML file per route with the right title, meta and schema.
      for (const route of ROUTES_SEO) {
        if (route.path === '/') continue;
        const file = resolve(outDir, `.${route.path}`, 'index.html');
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, applyRoute(base, route.path));
      }

      const lastmod = new Date().toISOString().slice(0, 10);
      const urls = ROUTES_SEO.map(
        (r) =>
          `  <url>\n    <loc>${absoluteUrl(r.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`,
      ).join('\n');
      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );

      // Fill in the domain so robots.txt / llms.txt always match SITE_URL.
      for (const name of ['robots.txt', 'llms.txt']) {
        const text = readFileSync(resolve(outDir, name), 'utf-8');
        writeFileSync(resolve(outDir, name), text.replace(/__SITE_URL__/g, SITE_URL));
      }
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
});
