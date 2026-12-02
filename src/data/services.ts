/**
 * Digital marketing & creative services offered by Sahraan Ahlam.
 * Descriptions focus on business value. NO guaranteed leads, sales, or
 * Google rankings are claimed. `icon` keys map in `src/components/icons.tsx`.
 */
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const SERVICES: Service[] = [
  {
    id: 'digital-marketing-strategy',
    title: 'Digital Marketing Strategy',
    description:
      'A clear, business-first plan that aligns your goals, audience and channels so every effort moves you forward.',
    icon: 'Compass',
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    description:
      'Consistent, on-brand content and community building that turns your social presence into real conversation and reach.',
    icon: 'Share2',
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    description:
      'Technical, on-page and content foundations that help search engines understand and surface your business to the right people.',
    icon: 'Search',
  },
  {
    id: 'meta-advertising',
    title: 'Meta Advertising',
    description:
      'Focused campaigns on Facebook and Instagram built around your audience, creative and measurable objectives.',
    icon: 'Ad',
  },
  {
    id: 'google-advertising',
    title: 'Google Advertising',
    description:
      'Search and display campaigns that capture intent at the moment people are looking for what you offer.',
    icon: 'Megaphone',
  },
  {
    id: 'wordpress',
    title: 'WordPress Website Development',
    description:
      'Clean, fast, easy-to-update websites you fully own, built on WordPress and structured for both people and search engines.',
    icon: 'WordPress',
  },
  {
    id: 'ai-web-development',
    title: 'AI-Assisted Web Development',
    description:
      'Modern, responsive websites built faster with AI-assisted workflows, without compromising on quality or control.',
    icon: 'BrainCircuit',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description:
      'Polished video content — cuts, pacing, captions and structure — crafted for social, ads and brand storytelling.',
    icon: 'Clapperboard',
  },
  {
    id: 'canva-design',
    title: 'Canva Design & Creative Design',
    description:
      'Eye-catching social posts, ads, presentations and brand creatives designed to look professional and stay on-brand.',
    icon: 'Palette',
  },
  {
    id: 'content-marketing',
    title: 'Content Marketing',
    description:
      'Content planning and creation that informs your audience, supports your strategy and builds lasting trust.',
    icon: 'Type',
  },
];
