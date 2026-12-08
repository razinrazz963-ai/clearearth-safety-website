import type React from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, buildHeadMeta, buildRouteJsonLd, getRouteSeo } from '../../data/seo';

// Keeps <title>, meta tags, canonical URL and page JSON-LD in sync with the
// current route. The same values are baked into each route's static HTML at
// build time (see vite.config.ts), so crawlers that skip JavaScript see them too.
export const Seo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const route = getRouteSeo(path);
    const head = document.head;

    document.title = route.title;

    for (const m of buildHeadMeta(route.path)) {
      let el = head.querySelector<HTMLMetaElement>(`meta[${m.attr}="${m.key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(m.attr, m.key);
        head.appendChild(el);
      }
      el.setAttribute('content', m.content);
    }

    let canonical = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      head.appendChild(canonical);
    }
    canonical.href = absoluteUrl(route.path);

    let ld = head.querySelector<HTMLScriptElement>('script#route-jsonld');
    if (!ld) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.id = 'route-jsonld';
      head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(buildRouteJsonLd(route.path));
  }, [pathname]);

  return null;
};
