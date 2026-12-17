"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { navSections, personal, type NavSectionId } from "@/data";
import { focusRing } from "@/lib/styles";
import { ThemeToggle } from "./ThemeToggle";

type NavSectionLinkProps = {
  id: NavSectionId;
  label: string;
  isHome: boolean;
  active: boolean;
  onSelect: () => void;
  variant: "desktop" | "mobile";
};

function NavSectionLink({
  id,
  label,
  isHome,
  active,
  onSelect,
  variant,
}: NavSectionLinkProps) {
  if (isHome) {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={
          variant === "desktop"
            ? `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${focusRing} ${
                active ? "text-accent" : "text-muted hover:text-foreground"
              }`
            : `w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                active ? "bg-card text-accent" : "text-foreground"
              }`
        }
      >
        {label}
      </button>
    );
  }

  return (
    <Link
      href={`/#${id}`}
      onClick={onSelect}
      className={
        variant === "desktop"
          ? `rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground ${focusRing}`
          : "block w-full rounded-lg px-3 py-2.5 text-sm font-medium text-foreground"
      }
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<NavSectionId>("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const sectionEls = navSections
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id as NavSectionId);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const selectSection = useCallback(
    (id: NavSectionId) => {
      if (isHome) {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setOpen(false);
    },
    [isHome],
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        aria-label="Main"
      >
        <Link
          href="/#home"
          className={`flex items-center gap-2 rounded-lg ${focusRing}`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
            {personal.logoInitial}
          </span>
          <span className="text-base font-semibold tracking-tight">
            {personal.name}
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navSections.map((item) => (
            <NavSectionLink
              key={item.id}
              {...item}
              isHome={isHome}
              active={active === item.id}
              onSelect={() => selectSection(item.id)}
              variant="desktop"
            />
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card ${focusRing}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background/95 px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navSections.map((item) => (
              <li key={item.id}>
                <NavSectionLink
                  {...item}
                  isHome={isHome}
                  active={active === item.id}
                  onSelect={() => selectSection(item.id)}
                  variant="mobile"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}