import type { Interest, NavItem, Project, SkillGroup } from './types';

export const PROFILE = {
  name: 'Cleofe T. Berioso',
  program: 'Bachelor of Science in Information Systems',
  university: 'Carlos Hilado Memorial State University',
  email: 'berioso.chmsu@gmail.com',
  github: 'https://github.com/Cleofe-Berioso',
};

export const INTRO_TEXT =
  "I'm a BSIS student at Carlos Hilado Memorial State University with a strong interest in programming, cybersecurity, and software engineering. I'm building my technical skills through practical projects and continuous learning.";

export const GOAL_TEXT =
  'My goal is to keep developing a practical understanding of how software and information systems can support people, organizations, and everyday processes. I value clear thinking, steady progress, and the opportunity to learn through hands-on work.';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Work', section: 'work' },
  { label: 'About', section: 'about' },
  { label: 'Skills', section: 'skills' },
];

export const PROJECTS: Project[] = [
  {
    slug: 'online-business-permit',
    title: 'Online Business Permit',
    kind: 'Web application',
    summary:
      'A web-based business permit system focused on digital access to business permitting services.',
    href: 'https://bpos.site/',
    technology: ['Next.js'],
    purpose:
      'The project explores how a web application can make business permitting services available through a digital interface.',
  },
  {
    slug: 'rescue-link',
    title: 'Rescue Link',
    kind: 'Web application',
    summary:
      'An emergency-response dashboard and the digital experience around it.',
    href: 'https://rescuelink-frontend.vercel.app',
    technology: [],
    purpose:
      'The project explores the structure and user experience of a digital emergency-response dashboard.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    body: 'Structured, styled, and interactive web interfaces.',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Frameworks and web',
    body: 'Tools I use for building web applications.',
    items: ['Next.js', 'PHP'],
  },
  {
    title: 'Programming and data',
    body: 'Foundations from coursework and practice.',
    items: ['Python', 'SQL'],
  },
  {
    title: 'Networking',
    body: 'How computers, systems, and services communicate.',
    items: ['Networking fundamentals'],
  },
];

export const INTERESTS: Interest[] = [
  {
    title: 'Software development',
    body: 'Building useful interfaces and taking an idea all the way to working software.',
  },
  {
    title: 'Cybersecurity',
    body: 'Secure systems, responsible practices, and the role security plays in modern technology.',
  },
  {
    title: 'Software engineering',
    body: 'Maintainable systems, collaborative development, and careful problem-solving.',
  },
];
