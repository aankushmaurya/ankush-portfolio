export default function SectionHeading({ index, eyebrow, title, accent, description, id }) {
  return (
    <header data-reveal className="mb-12 flex flex-col gap-5 sm:mb-16 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">
          {index && <span className="text-brand">{index}</span>}
          {eyebrow}
        </p>
        <h1
          id={id}
          className="mt-4 font-display text-5xl font-bold tracking-[-0.03em] sm:text-6xl md:text-7xl"
        >
          {title}{" "}
          {accent && <em className="font-serif font-normal text-brand">{accent}</em>}
        </h1>
      </div>
      {description && (
        <p className="max-w-sm leading-relaxed text-muted md:text-right">{description}</p>
      )}
    </header>
  );
}
