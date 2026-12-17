import { skillCategories } from "@/data";
import { Badge } from "./ui/Badge";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

export function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeader
        title="Skills"
        description="Technologies and tools I use to ship reliable products."
      />

      <div className="mt-12 flex flex-col items-center gap-10">
        {skillCategories.map((category) => (
          <div key={category.name} className="w-full max-w-3xl text-center">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
              {category.name}
            </h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {category.skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="pill">{skill}</Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}