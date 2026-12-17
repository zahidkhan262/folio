import type { SocialLink } from "./types";

export const personal = {
  copyrightYear: 2026,
  name: "Zahid",
  logoInitial: "Z",
  taglineParts: [
    { text: "Building ", highlight: false },
    { text: "Digital", highlight: true },
    { text: " Experiences That ", highlight: false },
    { text: "Matter.", highlight: true },
  ],
  caption:
    "Full-stack developer crafting accessible, performant web applications with modern tools. I turn ideas into polished products users love.",
  bio: `I'm a developer passionate about building thoughtful, user-centered digital products. With experience across startups and product teams, I focus on clean architecture, accessible interfaces, and measurable impact.`,
  experienceSummary:
    "5+ years shipping web products—from MVP prototypes to production systems serving thousands of users.",
  currentFocus:
    "Currently focused on React/Next.js ecosystems, design systems, and developer experience.",
  resumePath: "/resume.pdf",
  profileImage: "/profile.svg",
} as const;

export const socialLinks = {
  github: "https://github.com/zahidkhan262",
  linkedin: "https://www.linkedin.com/in/zahidkhan262",
  instagram: "https://www.instagram.com/zahidkhan262",
} as const;

export const socialNav: SocialLink[] = [
  { href: socialLinks.github, label: "GitHub", icon: "github" },
  { href: socialLinks.linkedin, label: "LinkedIn", icon: "linkedin" },
  { href: socialLinks.instagram, label: "Instagram", icon: "instagram" },
];