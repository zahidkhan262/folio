import { projects } from "@/data";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

export function ProjectsSection() {
  return (
    <Section id="projects" bordered={false}>
      <SectionHeader
        title="Projects"
        description="Selected work exploring product craft, performance, and thoughtful UX."
      />

      <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug} className="h-full">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}