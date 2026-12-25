import { kinds, otherProjects, projects } from "@/data/projects";
import { SectionHeading } from "../SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectRow } from "./ProjectRow";

export function Projects() {
  return (
    <section id="projects" className="page-section">
      {/* Lets a link to one kind land here before any script has run. */}
      {kinds.map(({ id }) => (
        <span key={id} id={`projects-${id}`} className="absolute top-0" />
      ))}
      <SectionHeading number="03." title="Projects" />
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {projects
          .filter(({ featured }) => featured)
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </div>
      <ul className="mt-7 border-t border-border">
        {projects
          .filter(({ featured }) => !featured)
          .map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
      </ul>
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
