"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { kinds, projects } from "@/data/projects";
import { SectionHeading } from "../SectionHeading";
import { announceChange } from "../swarm/change";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilter, type Filter } from "./ProjectFilter";
import { ProjectRow } from "./ProjectRow";
import { reflow } from "./reflow";

const hashFor = (filter: Filter) =>
  filter === "all" ? "#projects" : `#projects-${filter}`;

/** Null when the hash points at another part of the page. */
function filterFromHash(hash: string): Filter | null {
  if (hash === "#projects") return "all";
  return kinds.find(({ id }) => hash === hashFor(id))?.id ?? null;
}

export function ProjectBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const [announcement, setAnnouncement] = useState("");
  const results = useRef<HTMLDivElement>(null);
  const shown = useRef<Filter>("all");

  const visible = projects.filter(
    ({ kinds }) => filter === "all" || kinds.includes(filter),
  );
  const cards = visible.filter(({ featured }) => featured);
  const rows = visible.filter(({ featured }) => !featured);

  const show = useCallback((next: Filter) => {
    if (!results.current || shown.current === next) return;
    reflow(results.current, () => flushSync(() => setFilter(next)));
  }, []);

  useEffect(() => {
    const first = filterFromHash(window.location.hash);
    if (first) setFilter(first);

    const follow = () => {
      const next = filterFromHash(window.location.hash);
      if (next) show(next);
    };
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [show]);

  useEffect(() => {
    if (shown.current === filter) return;
    shown.current = filter;
    announceChange();
    const label = kinds.find(({ id }) => id === filter)?.label;
    setAnnouncement(
      `Showing ${visible.length} ${label ? `${label} ` : ""}projects`,
    );
  }, [filter, visible.length]);

  const choose = (next: Filter) => {
    show(next);
    window.history.replaceState(window.history.state, "", hashFor(next));
  };

  return (
    <>
      <div className="flex items-end justify-between">
        <div>
          <SectionHeading number="03." title="Projects" />
        </div>
        <div
          data-swarm="count"
          data-text={visible.length}
          aria-hidden="true"
          className="-mb-3.5 h-[84px] w-[130px] md:h-[104px] md:w-[190px]"
        />
      </div>
      <ProjectFilter value={filter} onChange={choose} />
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div ref={results} className="relative isolate">
        <div className="grid gap-5 md:grid-cols-2">
          {cards.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        {rows.length > 0 && (
          <ul className="mt-7 border-t border-border">
            {rows.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
