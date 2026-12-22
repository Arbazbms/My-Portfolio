export interface NavItem {
  label: string;
  fragment: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface Education {
  school: string;
  credential: string;
  period: string;
  summary: string;
}

export const profile = {
  name: 'Arbaz',
  role: 'Software Engineer',
  location: 'India',
  photo: '/arbaz-portrait.jpg',
  heroGif: '/hero-journey.gif',
  heroStill: '/hero-journey-still.jpg',
  roles: ['Angular developer', 'Backend tinkerer', 'UI perfectionist'],
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  address: 'Your City, India',
  availability: 'Open to interesting product and platform work',
  headline: 'I build reliable software that feels considered.',
  summary:
    'Software engineer focused on clean architecture, thoughtful UI, and shipping work that holds up in production. Comfortable across the stack, with a bias toward clarity over cleverness.',
  about: [
    'I like turning ambiguous product ideas into systems people can actually use — typed APIs, maintainable frontends, and interfaces that respect the user’s time.',
    'This site is a living template: swap the copy in one file, plug in real projects, and you have a portfolio ready to deploy.',
  ],
  nav: [
    { label: 'About', fragment: 'about' },
    { label: 'Experience', fragment: 'experience' },
    { label: 'Education', fragment: 'education' },
    { label: 'Skills', fragment: 'skills' },
    { label: 'Projects', fragment: 'work' },
  ] satisfies NavItem[],
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Email', href: 'mailto:hello@example.com' },
  ] satisfies SocialLink[],
  skills: [
    {
      title: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    },
    {
      title: 'Frontend',
      items: ['Angular', 'RxJS', 'HTML / SCSS', 'Accessible UI'],
    },
    {
      title: 'Backend & data',
      items: ['Node.js', 'REST APIs', 'PostgreSQL', 'Auth & sessions'],
    },
    {
      title: 'Practice',
      items: ['Git', 'Testing', 'Code review', 'CI-friendly structure'],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      name: 'This portfolio',
      description:
        'A production-minded Angular 21 site: standalone components, typed content, responsive layout, and a contact form with validation.',
      tags: ['Angular', 'TypeScript', 'SCSS'],
      href: '#',
    },
    {
      name: 'API-backed dashboard',
      description:
        'Replace this card with a real product: metrics, tables, and filters backed by a typed client and loading/empty/error states.',
      tags: ['Angular', 'RxJS', 'Design'],
    },
    {
      name: 'Internal tooling',
      description:
        'Placeholder for a tool that removed a manual workflow — include the problem, the constraint, and the outcome.',
      tags: ['Full-stack', 'DX'],
    },
  ] satisfies Project[],
  experience: [
    {
      role: 'Software Engineer',
      company: 'Your Company',
      period: '2023 — Present',
      summary:
        'Own features end to end: shape the API, implement the UI, and leave the codebase easier to change than you found it.',
      highlights: [
        'Shipped user-facing work with tests and clear pull requests',
        'Improved reliability around forms, auth, and data fetching',
        'Collaborated with design on interaction and empty states',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Previous Team',
      period: '2021 — 2023',
      summary: 'Built and maintained web applications used daily by internal and external users.',
      highlights: [
        'Reduced defect rate by tightening types and review habits',
        'Documented onboarding so new engineers could ship in week one',
      ],
    },
  ] satisfies Experience[],
  education: [
    {
      school: 'Your University',
      credential: 'B.E. / B.Tech in Computer Science',
      period: '2017 — 2021',
      summary: 'Core CS coursework with a focus on software engineering, data structures, and building real projects.',
    },
  ] satisfies Education[],
} as const;
