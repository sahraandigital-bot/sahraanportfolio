/** "My Approach / How I Work" process steps. Copy matches the brief exactly. */
export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'BUSINESS DISCOVERY',
    description:
      "Understand the client's business, products, services, goals, and current challenges.",
  },
  {
    number: '02',
    title: 'AUDIENCE RESEARCH',
    description:
      'Study the target audience, interests, behaviour, needs, demographics, and buying motivations.',
  },
  {
    number: '03',
    title: 'STRATEGY DEVELOPMENT',
    description: 'Create a strategy based on the business objectives and audience insights.',
  },
  {
    number: '04',
    title: 'CREATIVE EXECUTION',
    description:
      'Develop content, creatives, websites, campaigns, and marketing assets based on the strategy.',
  },
  {
    number: '05',
    title: 'OPTIMIZATION',
    description: 'Monitor performance, analyse results, and improve the strategy continuously.',
  },
];
