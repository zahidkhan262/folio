export type ExperienceItem = {
  company: string;
  title: string;
  startYear: number;
  endYear: number | null;
  description: string;
  current?: boolean;
};

export type EducationItem = {
  institution: string;
  degree: string;
  startYear: number;
  endYear: number;
  details?: string;
};

export type SkillCategory = {
  name: string;
  skills: string[];
};

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  challenges: string;
  solutions: string;
  liveUrl?: string;
  githubUrl?: string;
};

export type SocialIconName = "github" | "linkedin" | "instagram";

export type SocialLink = {
  href: string;
  label: string;
  icon: SocialIconName;
};

export type NavSectionId = "home" | "about" | "skills" | "projects";