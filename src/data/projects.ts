/**
 * PROJECTS / PORTFOLIO DATA
 * =========================
 *
 * Sahraan Ahlam has not added real projects yet, so `PROJECTS` is intentionally
 * EMPTY. The `Projects` section renders an elegant "Projects coming soon"
 * state. No fake clients, business names, campaign results, testimonials, or
 * completed projects are invented.
 *
 * HOW TO ADD A REAL PROJECT
 * -------------------------
 * 1. Put an optimized image (WebP/AVIF, ideally < 150 KB, correct aspect
 *    ratio, e.g. 1600x1000) in `public/projects/`, e.g. `public/projects/foo.webp`.
 * 2. Add an entry below. Everything except title/category/description/tools is
 *    optional. `loading="lazy"` is applied to thumbnails automatically.
 *
 *   {
 *     id: 'my-project',
 *     title: 'Project Title',
 *     category: 'Social Media Marketing',
 *     description: 'One or two sentences about the work.',
 *     thumbnail: '/projects/my-project.webp',
 *     thumbnailAlt: 'Describe the image for screen readers',
 *     tools: ['Canva', 'Meta Ads', 'WordPress'],
 *     projectUrl: 'https://example.com',      // live project link (optional)
 *     caseStudyUrl: '/projects/my-project',   // case study link (optional)
 *   }
 *
 * 3. Keep real, verifiable facts only.
 */
export interface Project {
  /** Stable unique key. */
  id: string;
  /** Project title. */
  title: string;
  /** Project category, e.g. "SEO", "Social Media", "WordPress". */
  category: string;
  /** Short description. */
  description: string;
  /** Path (in /public) or URL to an optimized thumbnail. */
  thumbnail?: string;
  /** Alt text for the thumbnail. */
  thumbnailAlt?: string;
  /** Tools used. */
  tools: string[];
  /** Live project link, if any. */
  projectUrl?: string;
  /** Case study link, if any. */
  caseStudyUrl?: string;
}

export const PROJECTS: Project[] = [
  // ---------------------------------------------------------------
  // EXAMPLE (commented out — replace with real work; nothing invented):
  // {
  //   id: 'example',
  //   title: 'Your Project Title',
  //   category: 'Digital Marketing',
  //   description: 'Short, factual description of the project.',
  //   thumbnail: '/projects/example.webp',
  //   thumbnailAlt: 'Screenshot of the project',
  //   tools: ['Canva', 'WordPress'],
  //   projectUrl: 'https://example.com',
  //   caseStudyUrl: undefined,
  // },
  // ---------------------------------------------------------------
];
