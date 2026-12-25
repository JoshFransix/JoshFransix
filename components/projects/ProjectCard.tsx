"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { FlowDiagram } from "./FlowDiagram";
import { ProjectLinks } from "./ProjectLinks";

type View = "Screen" | "Diagram";

function Picture({ project, view }: { project: Project; view: View }) {
  const { slug, name, shot, flow } = project;
  const missing = !shot && !flow;
  if (missing && process.env.NODE_ENV === "production") return null;

  return (
    <div className="relative -mx-2.5 -mt-2.5 mb-5 aspect-[16/10] overflow-hidden rounded-lg border border-border bg-background md:-mx-3.5 md:-mt-3.5">
      {shot && (
        <Image
          src={shot.src}
          alt={shot.alt}
          width={1280}
          height={800}
          sizes="(max-width: 767px) calc(100vw - 54px), (max-width: 1120px) 50vw, 520px"
          hidden={view !== "Screen"}
          style={{ objectPosition: shot.position ?? "top" }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      )}
      {flow && (!shot || view === "Diagram") && (
        <FlowDiagram slug={slug} name={name} flow={flow} />
      )}
      {missing && (
        <div className="grid h-full place-items-center rounded-[7px] border-2 border-dashed border-border text-[15px] text-muted">
          Screenshot to add
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const [view, setView] = useState<View>("Screen");
  const { name, role, summary, built, stack, links, note, shot, flow } =
    project;

  return (
    <article
      data-swarm="card"
      className="project-card group flex flex-col rounded-xl border border-border bg-card px-[18px] py-5 transition duration-200 hover:-translate-y-0.5 md:p-6">
      <Picture project={project} view={view} />
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[23px] font-bold leading-tight tracking-tight">
            {name}
          </h3>
          <p className="mt-1 font-mono text-[13.5px] leading-normal text-accent">
            {role}
          </p>
        </div>
        {shot && flow && (
          <div
            role="group"
            aria-label={`${name} picture`}
            className="-mt-1 flex flex-none rounded-[9px] border border-border bg-background p-[3px]"
          >
            {(["Screen", "Diagram"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => setView(option)}
                className="relative min-h-[36px] rounded-md px-2.5 text-[13px] font-medium text-muted transition-colors before:absolute before:-inset-y-1 before:inset-x-0 aria-pressed:bg-accent aria-pressed:text-on-accent"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
      <dl className="mb-[18px] grid grid-cols-[72px_minmax(0,1fr)] gap-x-3 gap-y-2.5 text-[15px] leading-normal md:grid-cols-[88px_minmax(0,1fr)] [&>dt]:text-muted">
        <dt>What it is</dt>
        <dd>{summary}</dd>
        {built && (
          <>
            <dt>I built</dt>
            <dd>{built}</dd>
          </>
        )}
        <dt>Stack</dt>
        <dd>{stack.join(", ")}</dd>
      </dl>
      <ProjectLinks name={name} links={links} note={note} className="mt-auto" />
    </article>
  );
}
