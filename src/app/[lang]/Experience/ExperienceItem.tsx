import { PlusIcon } from "@/components/Icons";

type ExperienceItemProps = {
  title: string;
  subtitle?: string;
  meta?: string;
  time: string;
  items: string[];
  badge?: string;
  defaultOpen?: boolean;
};

/** Collapsible card used by Experience and Education. */
export default function ExperienceItem({
  title,
  subtitle,
  meta,
  time,
  items,
  badge,
  defaultOpen = false,
}: ExperienceItemProps) {
  const header = (
    <>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h3 className="text-lg font-bold sm:text-xl">{title}</h3>
          {subtitle && (
            <span className="text-lg font-medium text-accent sm:text-xl">
              · {subtitle}
            </span>
          )}
          {badge && (
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
              {badge}
            </span>
          )}
        </div>
        {meta && <div className="mt-1 text-sm text-muted">{meta}</div>}
      </div>

      <div className="flex shrink-0 items-center gap-4 text-sm text-muted">
        {time}
        {items.length > 0 && (
          <span className="flex size-8 items-center justify-center rounded-full border border-line-strong text-accent transition-transform duration-300 group-open:rotate-45 group-hover:border-accent">
            <PlusIcon size={16} />
          </span>
        )}
      </div>
    </>
  );

  const card =
    "spotlight rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong";
  const row =
    "flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center sm:px-7";

  if (items.length === 0) {
    return (
      <div className={card}>
        <div className={row}>{header}</div>
      </div>
    );
  }

  return (
    <details
      open={defaultOpen}
      className={`accordion group ${card} open:border-accent/60`}
    >
      <summary className={`${row} cursor-pointer`}>{header}</summary>

      <ul className="flex flex-col gap-2.5 px-6 pb-6 sm:px-7">
        {items.map((item, index) => (
          <li
            key={index}
            className="relative pl-5 leading-relaxed text-body before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:rounded-full before:bg-accent [&_strong]:font-semibold [&_strong]:text-fg"
            dangerouslySetInnerHTML={{ __html: item }}
          />
        ))}
      </ul>
    </details>
  );
}
