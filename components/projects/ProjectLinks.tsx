import type { ProjectLink } from "@/data/projects";
import { ArrowIcon } from "../ArrowIcon";

interface ProjectLinksProps {
  name: string;
  links: ProjectLink[];
  className?: string;
}

export function ProjectLinks({
  name,
  links,
  className = "",
}: ProjectLinksProps) {
  const hasCode = links.some(({ url }) => url.startsWith("https://github.com/"));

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
          data-umami-event="project-click"
          data-umami-event-project={name}
          data-umami-event-link={label}
          className="group/link flex min-h-[44px] min-w-[44px] items-center gap-1 transition-colors hover:text-accent"
        >
          {label}
          <span className="sr-only"> {name}</span>
          <ArrowIcon className="text-accent transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      ))}
      {!hasCode && (
        <span className="flex min-h-[44px] items-center font-normal text-muted">
          Private code
        </span>
      )}
    </div>
  );
}
