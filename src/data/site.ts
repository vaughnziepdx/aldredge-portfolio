// Site-wide content for the homepage lists, header and footer.
// Order and labels follow knowledge/claude/decisions.md (30 Nov 2026).
// A row with no `href` renders as a plain row: no link, no hover action.

export const site = {
  name: 'Vaughn Aldredge',
  // PLACEHOLDER: Vaughn hasn't picked the public address yet. Change it here only.
  email: 'hello@aldredge.io',
  links: {
    // Hidden from the footer until Vaughn supplies the résumé file and LinkedIn URL (null = not shown).
    resume: null as string | null,
    linkedin: null as string | null,
    github: 'https://github.com/vaughnziepdx',
  },
};

export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Small builds', href: '/#small-builds' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '#contact' },
];

export interface Project {
  title: string;
  meta?: string;
  summary: string;
  tags: string[];
  href?: string;
}

export const projects: Project[] = [
  {
    title: 'Cheebo',
    meta: 'AI product · iOS · 2026',
    summary:
      'A food log that gets people to trust an uncertain number. I designed it, built it and put it in testers’ hands.',
    tags: ['AI product', 'iOS app'],
    href: '/cheebo',
  },
  {
    title: 'Plunk’s trust test',
    meta: 'Experiment · Startup · 2022',
    summary:
      'Realtors didn’t trust our AI home valuations. Showing what drives the value, and letting them change it, cut low-accuracy ratings from 50% to 33%.',
    tags: ['AI product', 'Experiment'],
  },
  {
    title: 'Amazon single-page checkout',
    meta: 'E-commerce · 1999',
    summary:
      'Checkout was seven pages. Our design manager and I sketched one page instead; I designed it, and the A/B test lifted sales 2.5%.',
    tags: ['E-commerce', 'A/B test'],
  },
];

export const moreWork: Project[] = [
  {
    title: 'Inspiren alerts',
    summary: 'Re-sorting a senior-care camera’s alerts by what the caregiver has to do next.',
    tags: ['AI product'],
  },
  {
    title: 'HERE pipelines UI',
    summary: 'A web interface for data engineers building mapping software, on a 13-product location platform.',
    tags: ['Platform'],
  },
];

export const smallBuilds: Project[] = [
  {
    title: 'MVC blender',
    summary: 'Three AI tools for a forensic expert, each with one job. She runs the critic on every report.',
    tags: ['AI tool'],
  },
  {
    title: 'Affirmation machine',
    summary: 'A web version of a cycling LED word sign I grew up with.',
    tags: ['Web toy'],
  },
  {
    title: 'Tree finder',
    summary: 'The trees outside your door, from Portland’s street tree inventory.',
    tags: ['Public data'],
  },
];
