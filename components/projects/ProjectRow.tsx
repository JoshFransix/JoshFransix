import Image from "next/image";
import type { Project } from "@/data/projects";
import { Disclosure } from "./Disclosure";
import { FlowDiagram } from "./FlowDiagram";
import { ProjectLinks } from "./ProjectLinks";

export function ProjectRow({ project }: { project: Project }) {
  const { slug, name, role, summary, stack, links, note, shot, flow } = project;

  return (
    <li
      data-swarm="row"
      className="project-row group grid items-center gap-x-6 gap-y-1 border-b border-border py-3.5 transition-colors hover:bg-tint md:grid-cols-[1.1fr_1.4fr_240px] lg:grid-cols-[1.1fr_2fr_250px]">
      <div className="flex items-center gap-4">
        {shot && (
          <Image
            src={shot.src}
            alt=""
            width={92}
            height={58}
            style={{ objectPosition: shot.position ?? "top" }}
            className="aspect-[16/10] w-[92px] flex-none rounded-md border border-border object-cover"
          />
        )}
        <div>
          <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] transition-transform duration-200 group-hover:translate-x-2">
            {name}
          </h3>
          <p className="text-sm leading-normal text-muted">{role}</p>
        </div>
      </div>
      <div className="text-[15px] leading-relaxed">
        <p>{summary}</p>
        <p className="text-sm leading-normal text-muted">{stack.join(", ")}</p>
      </div>
      <ProjectLinks
        name={name}
        links={links}
        note={note}
        className="md:justify-end"
      />
      {flow && (
        <Disclosure
          label={
            <>
              How it works
              <span className="sr-only"> {name}</span>
            </>
          }
          className="text-[15px] md:col-span-full"
        >
          <FlowDiagram
            slug={slug}
            name={name}
            flow={flow}
            className="w-full max-w-[520px] rounded-[10px] border border-border bg-background"
          />
        </Disclosure>
      )}
    </li>
  );
}
