import Image from "next/image";
import type { CSSProperties } from "react";
import type { OtherProject } from "@/data/projects";
import { ProjectLinks } from "./ProjectLinks";

interface OtherProjectCardProps {
  project: OtherProject;
  /** Its place in the list, so they come in one after the other. */
  step: number;
}

export function OtherProjectCard({ project, step }: OtherProjectCardProps) {
  const { name, summary, stack, links, shot } = project;

  return (
    <li
      style={{ "--step": step } as CSSProperties}
      className="disclosure-item flex"
    >
      <article
        data-swarm="card"
        className="group flex w-full flex-col rounded-xl border border-border bg-card p-3.5 transition duration-200 hover:-translate-y-0.5"
      >
        <div className="mb-4 aspect-[16/10] overflow-hidden rounded-lg border border-border bg-background">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={1280}
            height={800}
            sizes="(max-width: 639px) calc(100vw - 62px), (max-width: 1023px) 50vw, 330px"
            style={{ objectPosition: shot.position ?? "top" }}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <h3 className="text-[19px] font-bold leading-tight tracking-tight">
          {name}
        </h3>
        <p className="mt-2 text-[15px] leading-normal">{summary}</p>
        <p className="mb-2 mt-1.5 text-sm leading-normal text-muted">
          {stack.join(", ")}
        </p>
        <ProjectLinks name={name} links={links} className="mt-auto" />
      </article>
    </li>
  );
}
