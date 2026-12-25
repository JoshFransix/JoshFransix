import { kinds, otherProjects } from "@/data/projects";
import { SectionHeading } from "../SectionHeading";
import { ProjectBrowser } from "./ProjectBrowser";
import { ProjectLinks } from "./ProjectLinks";

export function Projects() {
  return (
    <section id="projects" className="page-section">
      {/* Lets a link to one kind land here before any script has run. */}
      {kinds.map(({ id }) => (
        <span key={id} id={`projects-${id}`} className="absolute top-0" />
      ))}
      <SectionHeading number="03." title="Projects" />
      <ProjectBrowser />
      <details className="mt-[18px]">
        <summary className="w-fit cursor-pointer py-3 font-medium text-accent">
          Other projects
        </summary>
        <ul className="mt-1 border-t border-border">
          {otherProjects.map(({ name, links }) => (
            <li
              key={name}
              className="group flex min-h-[72px] flex-wrap items-center justify-between gap-x-6 border-b border-border py-3.5 transition-colors hover:bg-tint"
            >
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] transition-transform duration-200 group-hover:translate-x-2">
                {name}
              </h3>
              <ProjectLinks name={name} links={links} />
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
