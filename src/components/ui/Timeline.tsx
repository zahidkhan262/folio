export type TimelineItem = {
  id: string;
  heading: string;
  subheading: string;
  period: string;
  description?: string;
  highlight?: boolean;
};

type TimelineProps = {
  title: string;
  items: TimelineItem[];
};

export function Timeline({ title, items }: TimelineProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <ol className="relative mt-8 space-y-0">
        <span
          className="absolute bottom-2 left-[7px] top-2 w-px bg-border sm:left-[11px]"
          aria-hidden
        />
        {items.map((item) => (
          <li key={item.id} className="relative pl-8 sm:pl-10">
            <span
              className={`absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:h-5 sm:w-5 ${
                item.highlight
                  ? "border-accent bg-accent"
                  : "border-border bg-card"
              }`}
              aria-hidden
            />
            <div
              className={`mb-8 rounded-xl border p-5 transition-colors ${
                item.highlight
                  ? "border-accent/40 bg-accent/5"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">{item.heading}</p>
                <p className="text-sm text-muted">{item.period}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">
                {item.subheading}
              </p>
              {item.description && (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}