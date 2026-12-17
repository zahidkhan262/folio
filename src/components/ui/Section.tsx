import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  bordered?: boolean;
  children: ReactNode;
};

export function Section({ id, bordered = true, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 ${
        bordered ? "border-b border-border/60" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}