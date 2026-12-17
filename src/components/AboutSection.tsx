import { education, experience, personal } from "@/data";
import { formatYearRange } from "@/lib/format";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";
import { Timeline } from "./ui/Timeline";

const experienceTimeline = experience.map((item) => ({
  id: `${item.company}-${item.startYear}`,
  heading: item.company,
  subheading: item.title,
  period: formatYearRange(item.startYear, item.endYear),
  description: item.description,
  highlight: item.current,
}));

const educationTimeline = education.map((item) => ({
  id: `${item.institution}-${item.endYear}`,
  heading: item.institution,
  subheading: item.degree,
  period: formatYearRange(item.startYear, item.endYear),
  description: item.details,
}));

export function AboutSection() {
  return (
    <Section id="about">
      <SectionHeader
        title="About"
        description="Background, journey, and what I&apos;m working on today."
        descriptionClassName="max-w-2xl"
      />

      <h3 className="mt-12 text-lg font-semibold tracking-tight">
        Professional introduction
      </h3>
      <div className="mt-4 grid max-w-3xl gap-6 leading-relaxed text-muted">
        <p>{personal.bio}</p>
        <p>{personal.experienceSummary}</p>
        <p className="font-medium text-foreground">{personal.currentFocus}</p>
      </div>

      <div className="mt-16 grid gap-16 lg:grid-cols-2">
        <Timeline title="Experience" items={experienceTimeline} />
        <Timeline title="Education" items={educationTimeline} />
      </div>
    </Section>
  );
}