import { useEffect } from 'react';
import { SITE } from '../site';

/**
 * Runtime SEO injection (single-page app):
 *  - canonical URL (absolute; configurable VITE_SITE_URL, falls back to origin)
 *  - Open Graph / Twitter absolute URLs
 *  - JSON-LD structured data (Person + WebSite + ProfessionalService)
 *
 * Static defaults live in index.html for crawlers that read raw HTML;
 * this keeps absolute URLs correct once a domain is configured.
 */
function baseUrl(): string {
  if (SITE.url) return SITE.url;
  if (typeof window !== 'undefined') return window.location.origin;
  return '';
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function Seo() {
  useEffect(() => {
    const base = baseUrl();
    const canonical = `${base}/`;
    const ogImage = `${base}${SITE.ogImagePath}`;

    // Canonical
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonical;

    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', ogImage);
    setMeta('name', 'twitter:image', ogImage);

    // JSON-LD structured data
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${canonical}#person`,
          name: SITE.name,
          jobTitle: SITE.profession,
          description: SITE.description,
          email: `mailto:${SITE.email}`,
          telephone: SITE.phoneTel,
          url: canonical,
          image: ogImage,
          sameAs: [SITE.instagramUrl],
          address: {
            '@type': 'PostalAddress',
            addressLocality: SITE.location.locality,
            addressRegion: SITE.location.region,
            addressCountry: SITE.location.countryCode,
          },
          knowsAbout: [...SITE.keywords, ...SKILLS_KNOWLEDGE],
        },
        {
          '@type': 'WebSite',
          '@id': `${canonical}#website`,
          name: SITE.name,
          url: canonical,
          inLanguage: SITE.language,
          publisher: { '@id': `${canonical}#person` },
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${canonical}#service`,
          name: `${SITE.name} — ${SITE.profession}`,
          provider: { '@id': `${canonical}#person` },
          areaServed: [
            { '@type': 'City', name: SITE.location.city },
            { '@type': 'State', name: SITE.location.region },
            { '@type': 'Country', name: SITE.location.country },
          ],
          serviceType: [
            'Digital Marketing Strategy',
            'Social Media Marketing',
            'Search Engine Optimization',
            'Meta Advertising',
            'Google Advertising',
            'WordPress Website Development',
            'AI-Assisted Web Development',
            'Video Editing',
            'Canva Design & Creative Design',
            'Content Marketing',
          ],
          url: canonical,
        },
      ],
    };

    const id = 'ld-json-primary';
    let script = document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, []);

  return null;
}

const SKILLS_KNOWLEDGE = [
  'Video Editing',
  'WordPress Development',
  'AI Web Development',
  'Search Engine Optimization',
  'Social Media Marketing',
  'Canva Design',
  'Meta Ads',
  'Google Ads',
  'Content Marketing',
  'Digital Marketing in Kerala',
];
