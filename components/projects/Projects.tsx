import { kinds, otherProjects } from "@/data/projects";
import { Disclosure } from "./Disclosure";
import { OtherProjectCard } from "./OtherProjectCard";
import { ProjectBrowser } from "./ProjectBrowser";

export function Projects() {
  return (
    <section id="projects" className="page-section">
      {/* Lets a link to one kind land here before any script has run. */}
      {kinds.map(({ id }) => (
        <span key={id} id={`projects-${id}`} className="absolute top-0" />
      ))}
      <ProjectBrowser />
      <Disclosure label="Other projects" className="mt-[18px]">
        <ul className="grid gap-5 pt-3 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, i) => (
            <OtherProjectCard key={project.name} project={project} step={i} />
          ))}
        </ul>
      </Disclosure>
    </section>
  );
}
