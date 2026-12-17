import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "aurora-dashboard",
    title: "Aurora Dashboard",
    shortDescription:
      "Real-time analytics dashboard with customizable widgets and team workspaces.",
    description:
      "Aurora Dashboard is a productivity-focused analytics suite for small teams. It aggregates metrics from multiple sources, surfaces trends with lightweight charts, and lets users build shareable report views without SQL.",
    image: "/projects/aurora.svg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    features: [
      "Drag-and-drop widget layout",
      "Role-based team workspaces",
      "Exportable PDF and CSV reports",
      "Dark mode with persisted preferences",
    ],
    challenges:
      "Rendering dozens of live charts without jank on mid-range laptops required careful data batching and memoization.",
    solutions:
      "Introduced incremental data fetching, virtualized tables, and deferred chart rendering tied to viewport visibility.",
    liveUrl: "https://example.com/aurora",
    githubUrl: "https://github.com/zahidkhan262/aurora-dashboard",
  },
  {
    slug: "flowcart",
    title: "FlowCart",
    shortDescription:
      "Headless e-commerce storefront with cart persistence and Stripe checkout.",
    description:
      "FlowCart demonstrates a composable storefront pattern: product catalog from a headless CMS, optimistic cart updates, and a streamlined Stripe checkout flow optimized for mobile conversion.",
    image: "/projects/flowcart.svg",
    technologies: ["Next.js", "React", "Node.js", "Tailwind CSS"],
    features: [
      "ISR product pages",
      "Guest and authenticated carts",
      "Inventory-aware checkout",
      "Accessible product filters",
    ],
    challenges:
      "Keeping cart state consistent across tabs and login sessions while avoiding race conditions on merge.",
    solutions:
      "Server-side cart reconciliation with version tokens and idempotent merge endpoints.",
    liveUrl: "https://example.com/flowcart",
    githubUrl: "https://github.com/zahidkhan262/flowcart",
  },
  {
    slug: "notely",
    title: "Notely",
    shortDescription:
      "Minimal markdown notes app with instant search and keyboard-first navigation.",
    description:
      "Notely is a distraction-free notes experience inspired by paper notebooks. Markdown rendering, full-text search, and shortcuts make capturing ideas fast for developers and writers.",
    image: "/projects/notely.svg",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    features: [
      "Markdown preview split view",
      "Fuzzy search across notebooks",
      "Offline-first local storage",
      "Command palette navigation",
    ],
    challenges:
      "Search had to stay sub-100ms on notebooks with thousands of entries in the browser.",
    solutions:
      "Indexed note metadata in a Web Worker with debounced incremental updates.",
    githubUrl: "https://github.com/zahidkhan262/notely",
  },
  {
    slug: "teamboard",
    title: "Teamboard",
    shortDescription:
      "Kanban-style project board with real-time updates and activity feed.",
    description:
      "Teamboard brings lightweight project tracking to remote teams. Boards, swimlanes, and an activity timeline keep everyone aligned without enterprise bloat.",
    image: "/projects/teamboard.svg",
    technologies: ["Next.js", "TypeScript", "REST APIs", "GitHub"],
    features: [
      "Real-time card updates",
      "Assignees and due dates",
      "Board templates",
      "Email digests for stale tasks",
    ],
    challenges:
      "Optimistic UI for drag-and-drop while maintaining authoritative server order.",
    solutions:
      "Operational transforms on column order with rollback UI on conflict.",
    liveUrl: "https://example.com/teamboard",
  },
  {
    slug: "palette-kit",
    title: "Palette Kit",
    shortDescription:
      "Design token explorer for generating accessible color scales from a brand hex.",
    description:
      "Palette Kit helps designers and developers build consistent color systems. Enter a brand color and export Tailwind-ready scales with WCAG contrast checks baked in.",
    image: "/projects/palette.svg",
    technologies: ["React", "JavaScript", "CSS", "Figma"],
    features: [
      "Contrast ratio matrix",
      "One-click Tailwind config export",
      "Light and dark theme previews",
      "Shareable palette links",
    ],
    challenges:
      "Generating perceptually even scales across hues required different luminance curves.",
    solutions:
      "OKLCH-based interpolation with hue-specific tuning tables.",
    githubUrl: "https://github.com/zahidkhan262/palette-kit",
  },
  {
    slug: "weatherline",
    title: "Weatherline",
    shortDescription:
      "Elegant weather app with location favorites and hourly precision forecasts.",
    description:
      "Weatherline focuses on clarity: current conditions, a 24-hour timeline, and a 7-day outlook with minimal chrome. Geolocation and saved cities sync across devices.",
    image: "/projects/weather.svg",
    technologies: ["Next.js", "Tailwind CSS", "REST APIs"],
    features: [
      "Geolocation with fallback search",
      "Hourly precipitation charts",
      "Severe weather alerts",
      "PWA install support",
    ],
    challenges:
      "Third-party API rate limits during traffic spikes on launch day.",
    solutions:
      "Edge caching with stale-while-revalidate and request coalescing per region.",
    liveUrl: "https://example.com/weatherline",
    githubUrl: "https://github.com/zahidkhan262/weatherline",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}