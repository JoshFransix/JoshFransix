import { useEffect, useRef } from "react";
import { countByKind, kinds, projects, type Kind } from "@/data/projects";

export type Filter = Kind | "all";

const options: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: projects.length },
  ...kinds.map((kind) => ({ ...kind, count: countByKind(kind.id) })),
];

interface ProjectFilterProps {
  value: Filter;
  onChange: (filter: Filter) => void;
}

export function ProjectFilter({ value, onChange }: ProjectFilterProps) {
  const bar = useRef<HTMLDivElement>(null);

  // The bar scrolls sideways on phones, so keep the chosen filter in view.
  useEffect(() => {
    const active = bar.current?.querySelector<HTMLElement>(
      '[aria-pressed="true"]',
    );
    if (!bar.current || !active) return;
    const { clientWidth } = bar.current;
    bar.current.scrollLeft =
      active.offsetLeft - (clientWidth - active.offsetWidth) / 2;
  }, [value]);

  return (
    <div
      ref={bar}
      role="group"
      aria-label="Filter projects"
      className="relative -mx-4 mb-[18px] mt-4 flex gap-2 overflow-x-auto px-4 py-1.5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {options.map(({ id, label, count }) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className="group/filter min-h-[44px] flex-none rounded-lg border border-border bg-card px-4 text-[15px] font-medium transition duration-200 hover:border-accent active:scale-[0.97] aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
        >
          {label}
          <span className="ml-1.5 font-normal text-muted transition-colors duration-200 group-aria-pressed/filter:text-inherit">
            {count}
          </span>
        </button>
      ))}
    </div>
  );
}
