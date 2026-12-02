/**
 * Skills. No proficiency percentages, ratings, scores, or years of experience
 * are shown — nothing here invents measurable claims.
 *
 * `icon` keys map to lucide-react icons in `src/components/icons.tsx`.
 */
export interface Skill {
  id: string;
  name: string;
  icon: string;
}

export const SKILLS: Skill[] = [
  { id: 'video-editing', name: 'Video Editing', icon: 'Clapperboard' },
  { id: 'wordpress', name: 'WordPress Development', icon: 'WordPress' },
  { id: 'ai-web', name: 'AI Web Development', icon: 'BrainCircuit' },
  { id: 'seo', name: 'Search Engine Optimization (SEO)', icon: 'Search' },
  { id: 'smm', name: 'Social Media Marketing (SMM)', icon: 'Share2' },
  { id: 'canva', name: 'Canva Designing', icon: 'SwatchBook' },
  { id: 'meta-ads', name: 'Meta Ads', icon: 'Ad' },
  { id: 'google-ads', name: 'Google Ads', icon: 'MousePointerClick' },
  { id: 'content', name: 'Content Marketing', icon: 'Type' },
];
