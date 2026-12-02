/**
 * Central site configuration for Sahraan Ahlam's portfolio.
 *
 * PERSONAL DATA — keep this in sync with the real contact details.
 * Everything shown publicly (name, contact info, links) reads from here so
 * there is a single source of truth.
 *
 * SITE URL / DOMAIN
 * ----------------
 * No domain name has been chosen yet, so NOTHING here hard-codes one.
 * To activate absolute canonical URLs, Open Graph URLs, JSON-LD `@id`s,
 * robots.txt sitemap reference and sitemap.xml:
 *
 *   1. Create a `.env` file (see `.env.example`) with
 *        VITE_SITE_URL=https://your-domain.com
 *   2. Update `public/robots.txt`  -> Sitemap: https://your-domain.com/sitemap.xml
 *   3. Update `public/sitemap.xml` -> replace https://example.com with your domain
 *   4. Rebuild. Canonical + sharing metadata are injected at runtime; if
 *      VITE_SITE_URL is empty the current origin is used automatically.
 */
export const SITE = {
  name: 'Sahraan Ahlam',
  shortName: 'SA',
  profession: 'Digital Marketer',
  tagline: 'Digital Marketing & Creative Strategy',
  heroLabel: 'DIGITAL MARKETING & CREATIVE STRATEGY',
  heroHeadline: 'I TURN DIGITAL IDEAS INTO GROWTH.',
  heroAlternateHeadline: 'Building Brands. Creating Impact. Driving Growth.',
  heroSupport:
    "I'm Sahraan Ahlam, a digital marketer focused on understanding businesses, their audiences, and creating digital strategies that help brands grow.",
  description:
    'Sahraan Ahlam is a digital marketer in Thrissur, Kerala, India, helping businesses grow with strategy, creativity, SEO, social media marketing, advertising, web development and content.',
  keywords: [
    'Digital Marketer in Thrissur',
    'Digital Marketing in Kerala',
    'Digital Marketing Strategist in Kerala',
    'Freelance Digital Marketer in Thrissur',
    'SEO Services in Thrissur',
    'Social Media Marketing in Kerala',
    'WordPress Developer in Thrissur',
    'Meta Ads Specialist in Kerala',
  ],
  // Contact (real, provided details only — nothing invented).
  email: 'sahraan.digital@gmail.com',
  phoneDisplay: '8301044591',
  phoneTel: '+918301044591',
  whatsappNumber: '918301044591', // wa.me uses full international format, no '+'
  whatsappUrl: 'https://wa.me/918301044591',
  instagramHandle: '@sahraan__',
  instagramUrl: 'https://www.instagram.com/sahraan__/',
  // Location
  location: {
    locality: 'Vadakkekad',
    city: 'Thrissur',
    region: 'Kerala',
    country: 'India',
    countryCode: 'IN',
    display: 'Thrissur, Kerala, India',
    fullDisplay: 'Vadakkekad, Thrissur, Kerala, India',
  },
  // Absolute base URL. Configurable; falls back to window.location.origin at runtime.
  // NO domain name is invented here.
  url: (import.meta.env?.VITE_SITE_URL ?? '').replace(/\/+$/, ''),
  ogImagePath: '/og-image.png',
  themeColor: '#080808',
  language: 'en',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;
