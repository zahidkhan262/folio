type SectionHeaderProps = {
  title: string;
  description: string;
  descriptionClassName?: string;
};

export function SectionHeader({
  title,
  description,
  descriptionClassName = "max-w-xl",
}: SectionHeaderProps) {
  return (
    <>
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p
        className={`mx-auto mt-3 text-center text-muted ${descriptionClassName}`}
      >
        {description}
      </p>
    </>
  );
}