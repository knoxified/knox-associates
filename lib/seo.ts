import type { Metadata } from 'next';
import { SITE } from './site';

/**
 * Adds per-page Open Graph and Twitter data to a page's metadata.
 * Without this, every page inherits the homepage's og:title and og:url.
 * `title` must be a plain string and `alternates.canonical` a path such as '/about/'.
 */
export function withSocial(m: Metadata & { title: string; description: string; alternates: { canonical: string } }): Metadata {
  const canonical = m.alternates.canonical as string;
  const url = `${SITE.url}${canonical}`;
  const title = `${m.title} | ${SITE.name}`;
  return {
    ...m,
    openGraph: {
      type: 'website', siteName: SITE.name, locale: 'en_NG', title, description: m.description, url,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: 'summary_large_image', title, description: m.description, images: ['/og.png'] },
  };
}
