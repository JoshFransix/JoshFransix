import type { ProjectLink } from "@/data/projects";

interface ProjectLinksProps {
  name: string;
  links: ProjectLink[];
  note?: string;
  className?: string;
}

export function ProjectLinks({
  name,
  links,
  note,
  className = "",
}: ProjectLinksProps) {
  return (
    <div
      className={`flex flex-wrap gap-x-[18px] text-[15px] font-medium ${className}`}
    >
      {links.map(({ label, url }) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link flex min-h-[44px] min-w-[44px] items-center gap-1 transition-colors hover:text-accent"
        >
          {label}
          <span className="sr-only"> {name}</span>
          <span
            aria-hidden="true"
            className="text-accent transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          >
            &#8599;
          </span>
        </a>
      ))}
      {note && (
        <span className="flex min-h-[44px] items-center font-normal text-muted">
          {note}
        </span>
      )}
    </div>
  );
}
