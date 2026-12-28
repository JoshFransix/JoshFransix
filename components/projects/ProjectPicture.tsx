"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { FlowDiagram } from "./FlowDiagram";

export type View = "Screen" | "Diagram";

// The diagram opens like a bubble from the switch, just below the picture.
const CLOSED = "circle(0% at 86% 108%)";
const OPEN = "circle(145% at 86% 108%)";

interface ProjectPictureProps {
  project: Project;
  view: View;
}

export function ProjectPicture({ project, view }: ProjectPictureProps) {
  const { slug, name, shot, flow } = project;
  const bubble = useRef<HTMLDivElement>(null);
  const shown = useRef(view);
  const diagram = !shot || view === "Diagram";
  const [opened, setOpened] = useState(diagram);
  if (diagram && !opened) setOpened(true);

  useEffect(() => {
    if (shown.current === view) return;
    shown.current = view;
    const layer = bubble.current;
    if (
      !layer ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const opening = view === "Diagram";
    const [running] = layer.getAnimations();
    const from = running
      ? getComputedStyle(layer).clipPath
      : opening
        ? CLOSED
        : OPEN;
    running?.cancel();
    layer.animate(
      [
        { clipPath: from, visibility: "visible" },
        { clipPath: opening ? OPEN : CLOSED, visibility: "visible" },
      ],
      {
        duration: opening ? 750 : 600,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    );
  }, [view]);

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
          aria-hidden={diagram}
          style={{ objectPosition: shot.position ?? "top" }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      )}
      {flow && opened && (
        <div
          ref={bubble}
          data-open={diagram}
          className="flow-bubble absolute inset-0 bg-background"
        >
          <FlowDiagram slug={slug} name={name} flow={flow} />
        </div>
      )}
      {missing && (
        <div className="grid h-full place-items-center rounded-[7px] border-2 border-dashed border-border text-[15px] text-muted">
          Screenshot to add
        </div>
      )}
    </div>
  );
}
