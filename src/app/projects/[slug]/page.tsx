import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SocialIcon } from "@/components/SocialIcon";
import { Badge } from "@/components/ui/Badge";
import { getProjectBySlug, personal, projects } from "@/data";
import { focusRing } from "@/lib/styles";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — ${personal.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#projects"
          className={`inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent ${focusRing}`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to portfolio
        </Link>

        <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>

        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-border bg-card">
          <Image
            src={project.image}
            alt={`${project.title} cover`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>

        <p className="mt-8 text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Technologies</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Key features</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">Challenges</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.challenges}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">Solutions</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.solutions}
            </p>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] ${focusRing}`}
            >
              Live demo
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent ${focusRing}`}
            >
              GitHub
              <SocialIcon name="github" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}