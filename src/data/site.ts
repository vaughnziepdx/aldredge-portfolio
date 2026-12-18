// Site-wide content for the homepage lists, header and footer.
// Order and labels follow knowledge/claude/decisions.md (30 Nov 2026).
// Amazon checkout came off the projects list 17 Dec 2026 (Vaughn): too old to sit with the main pieces;
// it lives as one line on the About page and stays his interview backup.
// A row with no `href` renders as a plain row: no link, no hover action.

export const site = {
  name: 'Vaughn Aldredge',
  // Vaughn's public address (17 Dec 2026). The footer obfuscates it in the HTML source.
  email: 'vaughna@gmail.com',
  links: {
    // null hides a link. The résumé is the web copy (no phone number) of Vaughn's Figma export.
    resume: '/vaughn-aldredge-resume.pdf' as string | null,
    linkedin: 'https://www.linkedin.com/in/vaughnaldredge/' as string | null,
    github: 'https://github.com/vaughnziepdx',
    // "Let's talk" buttons open Vaughn's Cal.com booking page (17 Dec 2026). Email stays everywhere else.
    booking: 'https://cal.com/vaughn-aldredge/30min',
  },
};

export const nav = [
  { label: 'Work', href: '/#projects' },
  { label: 'About', href: '/about' },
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
    meta: 'Experiment · Startup · 2021',
    summary:
      'Realtors didn’t trust our AI home valuations. Showing what drives the value, and letting them change it, cut low-accuracy ratings from 50% to 33%.',
    tags: ['AI product', 'Experiment'],
    href: '/plunk-trust',
  },
];

export const moreWork: Project[] = [
  {
    title: 'Inspiren alerts',
    summary: 'Re-sorting a senior-care camera’s alerts by what the caregiver has to do next.',
    tags: ['AI product'],
  },
  {
    title: 'HERE pipelines',
    summary: 'Engineers said they’d never use a UI. I prototyped one instead of waiting six months for a study, and we were in beta before it reported.',
    tags: ['Platform'],
    href: '/here',
  },
];

export const smallBuilds: Project[] = [
  {
    title: 'Report stress test',
    summary: 'An AI that reads an expert witness report the way opposing counsel will, ranks its weakest points and says how to fix each. Built from a working expert’s knowledge.',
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
