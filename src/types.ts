export interface Project {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  href: string;
  technology: string[];
  purpose: string;
  /** Optional case-study sections. Leave out until the details are confirmed. */
  role?: string;
  process?: string;
  lessons?: string;
}

export type IconName =
  | 'arrow-left'
  | 'arrow-up'
  | 'check'
  | 'copy'
  | 'external'
  | 'github'
  | 'mail'
  | 'menu'
  | 'x';

export interface NavItem {
  label: string;
  /** Section id on the home page. */
  section: string;
}

export interface SkillGroup {
  title: string;
  body: string;
  items: string[];
}

export interface Interest {
  title: string;
  body: string;
}
