export type NavItem = {
  label: string;
  href: `#${string}`;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: readonly string[];
};

export type Project = {
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  capabilities: readonly string[];
  href?: string;
};

export type EducationItem = {
  qualification: string;
  field: string;
  institution: string;
  period: string;
};
