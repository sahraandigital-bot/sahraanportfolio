# Sahraan Ahlam — Digital Marketer · Premium Portfolio

A cinematic, black + orange personal portfolio for **Sahraan Ahlam**, a digital marketer in **Thrissur, Kerala, India**.

Built with **React 19 + TypeScript + Vite**, hand-crafted CSS (no UI kit), self-hosted variable fonts (**Space Grotesk** + **Inter**), and a single icon library (**lucide-react**, tree-shaken). No animation framework, no heavy 3D, no invented content.

---

## Quick start

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build -> dist/   (tsc -b && vite build)
npm run preview  # preview the production build
npm run lint     # oxlint
```

Node 18+ recommended (built & tested on Node 26).

---

## Tech stack & performance

- **React 19** function components, hooks, no class components, no unnecessary re-renders.
- **TypeScript** strict; `verbatimModuleSyntax`; `noUnusedLocals`/`noUnusedParameters`.
- **Vite 8** bundling; self-hosted `@fontsource-variable/*` fonts (no external font CDN, `font-display` handled, no layout shift).
- **No animation library.** Motion is CSS + Web Animations via CSS keyframes + `IntersectionObserver` + `requestAnimationFrame`, **transform & opacity only**, `will-change` used sparingly.
- **No images invented.** Hero/about/contact visuals are abstract CSS/SVG art — **no stock photos, no fabricated photo of Sahraan Ahlam**. Project thumbnails are `loading="lazy"`, `decoding="async"`, explicit width/height to prevent CLS.
- **No fake data.** No invented clients, results, testimonials, stats, experience, certifications, or domain name. The Projects section ships **empty** with an elegant "Projects coming soon" state.
- Limited `backdrop-filter`/`filter: blur`, no video backgrounds, no canvas/WebGL particle systems (CSS-only micro-particles), no expensive continuous animations.
- **`prefers-reduced-motion`** fully respected: CSS kills animations/transitions; JS effects (parallax, magnetic, custom cursor, ambient light, smooth scroll) disable; reveals become instant; progress lines snap. Native smooth scrolling disabled under reduced motion.
- Semantic HTML5, skip link, focus-visible, ARIA, `aria-current`, focus trap + `inert` on mobile menu, `aria-live`, labelled form fields, dark color-scheme.

---

## Project structure

```
src/
  main.tsx                 app entry (fonts, styles)
  App.tsx                  section composition
  site.ts                  SINGLE SOURCE OF TRUTH: name, contact, SEO, site URL
  styles/
    tokens.css             palette + type + motion tokens
    base.css               reset, a11y, reveal/word systems, reduced motion
    components.css         all component styles + responsive breakpoints
  components/
    Navigation.tsx         sticky nav, active section, mobile menu, CTA
    Hero.tsx               cinematic hero + abstract 3D + parallax + mouse
    About.tsx              "More Than Marketing."
    Approach.tsx           01–05 timeline + scroll progress
    Skills.tsx             skills list
    Projects.tsx           Projects section + reusable ProjectCard
    Services.tsx           10 services
    Contact.tsx            contact section + validated form + links
    Footer.tsx             minimal footer + back to top + dynamic year
    Reveal.tsx             scroll-reveal wrapper (any element)
    WordReveal.tsx         word-by-word headline reveal
    Magnetic.tsx           magnetic hover wrapper
    Button.tsx             premium button (magnetic, variants, link/button)
    ScrollProgress.tsx     scroll progress bar
    AmbientLight.tsx       mouse-following ambient light
    Cursor.tsx             custom cursor
    SkillIcon.tsx          icon map + SkillIcon
    icons.tsx              custom Instagram / WhatsApp / WordPress glyphs
  hooks/
    useReveal.ts           one-shot IntersectionObserver reveal
    useMagnetic.ts         magnetic effect
    useReducedMotion.ts    prefers-reduced-motion
  data/
    approach.ts            5-step process copy
    skills.ts              skills list
    services.ts            10 services
    projects.ts            project system + empty PROJECTS[]
  seo/Seo.tsx              canonical + OG + JSON-LD injection
public/
  favicon.svg
  og-image.png             1200x630 generated (scripts/generate-og-image.mjs)
  robots.txt
  sitemap.xml
scripts/generate-og-image.mjs
```

---

## Contact details (used everywhere, real only)

- **Name:** Sahraan Ahlam
- **Profession:** Digital Marketer
- **Location:** Vadakkekad, Thrissur, Kerala, India
- **Phone:** 8301044591 (`tel:+918301044591`)
- **WhatsApp:** 8301044591 → https://wa.me/918301044591
- **Email:** sahraan.digital@gmail.com
- **Instagram:** @sahraan__ → https://www.instagram.com/sahraan__/

> Date of birth (29 April 2007) is intentionally **not** displayed publicly.

Edit `src/site.ts` to change any of these. They propagate to nav, hero, contact, footer, links, and SEO/JSON-LD.

---

## Contact form — no fake submissions

The optional contact form (`src/components/Contact.tsx`) has **full client-side validation** (required fields, email format, min lengths, error wiring via `aria-invalid`/`aria-describedby`, `role="alert"`, focus-to-first-invalid, honeypot). **It does not pretend to send.** On valid submit it builds a pre-filled `mailto:` to `sahraan.digital@gmail.com` and opens the visitor's email app, with a clear note. The prominent **Contact Me / WhatsApp Me / Follow on Instagram** links work independently and always function.

If you want server-side delivery later, replace the `onSubmit` body with a `fetch()` to your own endpoint (e.g. a serverless function / Formspree / your API) — **no fake endpoint is shipped.**

---

## Adding real projects

Edit `src/data/projects.ts`. `PROJECTS` is `Project[]`, currently empty. Nothing is invented. Each entry supports everything the brief requires; only `title`, `category`, `description`, `tools` are needed:

```ts
{
  id: 'my-project',
  title: 'Project Title',
  category: 'Social Media Marketing',     // category
  description: 'Short, factual description.',
  thumbnail: '/projects/my-project.webp', // optimized image in public/ (WebP/AVIF, < ~150 KB)
  thumbnailAlt: 'Screenshot of ...',      // alt text
  tools: ['Canva', 'Meta Ads'],           // tools used
  projectUrl: 'https://example.com',      // live link (optional)
  caseStudyUrl: '/projects/my-project',   // case study link (optional, SEO-friendly slug)
}
```

Cards (`ProjectCard`) render category, lazy image or clean placeholder, description, tools, and conditional **View Project / Case Study** links, with premium hover. A commented example is in `projects.ts`. When `PROJECTS` is non-empty the grid renders; when empty, the "Projects coming soon" state shows.

**Optimize images** before adding (resize, WebP/AVIF, `<150 KB`). Don't add stock photos. Keep `projectUrl`/`caseStudyUrl` truthful.

---

## Editing content

- **Personal / contact / SEO:** `src/site.ts`
- **Skills:** `src/data/skills.ts`
- **Services:** `src/data/services.ts`
- **How I work:** `src/data/approach.ts`
- **Projects:** `src/data/projects.ts`
- **Copy inside sections:** components in `src/components/*`

**Adding a personal photo later:** the site intentionally uses abstract visuals. Drop an optimized image (e.g. `public/me.webp`, WebP, square, `<150 KB`, correct `width`/`height`) and render an `<img>` with descriptive `alt`. It's safe to add without reworking layout. No placeholder photo is shipped.

---

## SEO

Implemented from the start:

- **Title:** `Sahraan Ahlam — Digital Marketer in Thrissur, Kerala | Strategy, Creativity & Growth`
- Unique **meta description**; natural keyword targeting (not stuffed): *Digital Marketer in Thrissur, Digital Marketing in Kerala, Digital Marketing Strategist in Kerala, Freelance Digital Marketer in Thrissur, SEO Services in Thrissur, Social Media Marketing in Kerala, WordPress Developer in Thrissur, Meta Ads Specialist in Kerala*.
- **Semantic HTML5**; exactly **one `<h1>`**; correct `<h2>`/`<h3>` hierarchy; landmarks (`header/nav/main/section/article/footer`); `aria-labelledby`.
- **Open Graph** + **Twitter Card** metadata; generated **`og-image.png`** (1200×630).
- **Canonical** (`<link rel="canonical">`, absolute, injected at runtime) + `og:url`.
- **`public/robots.txt`** + **`public/sitemap.xml`**.
- **Image alt text** (descriptive; decorative images `aria-hidden`).
- **JSON-LD structured data** (`@graph`): **Person** + **WebSite** + **ProfessionalService** (name, jobTitle, email, telephone, address locality/region/country, `sameAs` Instagram, serviceType, areaServed). No invented facts; no `aggregateRating`.
- **Local SEO identity:** *Sahraan Ahlam — Digital Marketer in Thrissur, Kerala.* No keyword stuffing. **No ranking guarantees.**
- **Mobile-first**, semantic, fast rendering; `lang="en"`, `og:locale=en_IN`.
- **Internal navigation links** throughout.

### Domain / canonical URL — NO domain name has been invented

There is intentionally **no hard-coded domain**. To activate absolute SEO URLs:

1. `cp .env.example .env` and set:
   ```
   VITE_SITE_URL=https://your-domain.com
   ```
   (also works with build-time env on your host). Leave empty to use the current origin automatically.
2. **`public/robots.txt`** → `Sitemap: https://your-domain.com/sitemap.xml`
3. **`public/sitemap.xml`** → replace `https://example.com` with `https://your-domain.com`
4. Rebuild. Canonical, `og:url`, `og:image`, JSON-LD `@id`s then use your domain. (`https://example.com` in `robots.txt`/`sitemap.xml` is an obvious placeholder, not an invented brand domain.)

---

## Animation inventory

Smooth scrolling · scroll-triggered reveals (`Reveal`) · staggered word reveal (`WordReveal`) · hero load animation · parallax (hero) · mouse-following ambient light · custom cursor · magnetic buttons · animated underlines · hover micro-interactions · 3D transforms · scroll progress bar · active-section nav · elegant mobile menu · scroll-driven timeline progress · abstract animated visuals · section transitions. All reduced-motion safe, transform/opacity based, non-blocking. No animated counters (no real data).

---

## Accessibility & quality

WCAG-minded contrast (orange `#FF6A24`/`#F04A16` on `#080808`, text `#F5F5F5`, muted `#A1A1A1`, `rgba(255,255,255,0.09)` borders), `:focus-visible`, skip link, keyboard-operable nav/menu/form, `aria-*`, reduced motion, no horizontal overflow, responsive type via `clamp()`, touch targets, print styles.

## Deploy

`npm run build`, serve `dist/`. Set `VITE_SITE_URL`, `robots.txt`, `sitemap.xml`, OG/canonical as above. Any static host / CDN works; no backend required.
