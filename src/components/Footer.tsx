import { personal, socialLinks } from "@/data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-muted sm:flex-row sm:text-left">
        <p>
          © {personal.copyrightYear} {personal.name}. All rights reserved.
        </p>
        <p>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline-offset-4 hover:text-accent hover:underline"
          >
            GitHub
          </a>
          <span className="mx-2" aria-hidden>
            ·
          </span>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline-offset-4 hover:text-accent hover:underline"
          >
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}