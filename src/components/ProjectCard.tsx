import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data";
import { focusRing } from "@/lib/styles";
import { Badge } from "./ui/Badge";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${focusRing}`}
    >
      <div className="relative aspect-video overflow-hidden bg-background">
        <Image
          src={project.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-background/90 text-foreground opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
          <ExternalLink className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="line-clamp-2 mt-2 flex-1 text-sm leading-relaxed text-muted">
          {project.shortDescription}
        </p>
        {project.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <li key={tech}>
                <Badge variant="subtle">{tech}</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}