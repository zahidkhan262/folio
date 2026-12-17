import Image from "next/image";
import Link from "next/link";
import { personal, socialNav } from "@/data";
import { focusRing } from "@/lib/styles";
import { SocialIcon } from "./SocialIcon";
import { Section } from "./ui/Section";

export function HeroSection() {
  return (
    <Section id="home">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="animate-fade-up text-sm font-medium uppercase tracking-widest text-accent">
            Hi, I&apos;m {personal.name}
          </p>
          <h1 className="animate-fade-up-delay mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            {personal.taglineParts.map((part, index) =>
              part.highlight ? (
                <span key={index} className="text-accent">
                  {part.text}
                </span>
              ) : (
                <span key={index}>{part.text}</span>
              ),
            )}
          </h1>
          <p className="animate-fade-up-delay mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {personal.caption}
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-4">
            <a
              href={personal.resumePath}
              download
              className={`inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] ${focusRing}`}
            >
              Download Resume
            </a>
            <div className="flex items-center gap-2">
              {socialNav.map(({ href, label, icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-accent hover:text-accent ${focusRing}`}
                >
                  <SocialIcon name={icon} className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="animate-fade-up-delay relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
            <Image
              src={personal.profileImage}
              alt={`${personal.name} — developer portrait`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div
            className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-accent/20"
            aria-hidden
          />
        </div>
      </div>
    </Section>
  );
}