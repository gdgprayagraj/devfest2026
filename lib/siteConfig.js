/** Canonical production origin used for metadata, sitemaps, structured data, and share links. */
export const SITE_URL = 'https://devfest.gdgprayagraj.com';

/** Official GDG Community DevFest Prayagraj 2026 event & chapter links. */
export const GDG_EVENT_URL = 'https://gdg.community.dev/e/mbsctf/';
export const GDG_CHAPTER_URL = 'https://gdg.community.dev/gdg-prayagraj/';

/**
 * Build a Schema.org BreadcrumbList object using absolute URLs on SITE_URL.
 * @param {Array<{ name: string, path: string }>} items
 */
export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
