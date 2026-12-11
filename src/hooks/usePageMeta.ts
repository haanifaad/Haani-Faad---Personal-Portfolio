import { useEffect } from 'react';
import { getRouteMeta } from '../utils/navigationLogic';

function upsertMeta(selector: string, attributeName: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Synchronizes document title and OpenGraph/description meta tags with the active route.
 */
export function usePageMeta(pathname: string) {
  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.description,
    );
  }, [pathname]);
}
