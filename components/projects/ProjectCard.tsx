"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectPicture, type View } from "./ProjectPicture";

export function ProjectCard({ project }: { project: Project }) {
  const [view, setView] = useState<View>("Screen");
  const { name, role, summary, built, stack, links, shot, flow } =
    project;

  return (
    <article
      data-swarm="card"
      className="project-card group flex flex-col rounded-xl border border-border bg-card px-[18px] py-5 transition duration-200 hover:-translate-y-0.5 md:p-6">
      <ProjectPicture project={project} view={view} />
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[23px] font-bold leading-tight tracking-tight">
            {name}
          </h3>
          {role && (
            <p className="mt-1 font-mono text-[13.5px] leading-normal text-accent">
              {role}
            </p>
          )}
        </div>
        {shot && flow && (
          <div
            role="group"
            aria-label={`${name} picture`}
            data-view={view}
            className="view-switch relative -mt-1 grid flex-none grid-cols-2 rounded-[9px] border border-border bg-background p-[3px]"
          >
            {(["Screen", "Diagram"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => setView(option)}
                className="relative min-h-[36px] rounded-md px-2.5 text-[13px] font-medium text-muted transition-colors duration-300 before:absolute before:-inset-y-1 before:inset-x-0 aria-pressed:text-on-accent"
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
      <ProjectLinks name={name} links={links} className="mt-auto" />
    </article>
  );
}
