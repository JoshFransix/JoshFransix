"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { announceChange } from "../swarm/change";

const OPEN_MS = 480;
const CLOSE_MS = 340;

interface DisclosureProps {
  label: ReactNode;
  className?: string;
  children: ReactNode;
}

/** A details element that glides open and shut, and still works without a script. */
export function Disclosure({
  label,
  className = "",
  children,
}: DisclosureProps) {
  const root = useRef<HTMLDetailsElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const toggle = (event: MouseEvent) => {
    const box = root.current;
    const body = panel.current;
    if (
      !box ||
      !body ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    event.preventDefault();

    // Measured mid-flight too, so a quick second click turns back from there.
    const opening = !box.open || box.hasAttribute("data-closing");
    const from = box.open ? body.offsetHeight : 0;
    box.open = true;
    box.toggleAttribute("data-closing", !opening);
    body.getAnimations().forEach((animation) => animation.cancel());
    const full = body.offsetHeight;

    const glide = body.animate(
      [
        { height: `${from}px`, opacity: from / full, overflow: "clip" },
        {
          height: `${opening ? full : 0}px`,
          opacity: opening ? 1 : 0,
          overflow: "clip",
        },
      ],
      {
        duration: opening ? OPEN_MS : CLOSE_MS,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      },
    );
    glide.onfinish = () => {
      if (!opening) {
        box.open = false;
        box.removeAttribute("data-closing");
      }
      glide.cancel();
    };
  };

  return (
    <details
      ref={root}
      className={`disclosure ${className}`}
      onToggle={announceChange}
    >
      <summary
        onClick={toggle}
        className="flex min-h-[44px] w-fit cursor-pointer list-none items-center gap-2 font-medium text-accent [&::-webkit-details-marker]:hidden"
      >
        {label}
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className="disclosure-arrow h-3 w-3 flex-none fill-none stroke-current stroke-[1.6]"
        >
          <path d="M2 4.2l4 4 4-4" />
        </svg>
      </summary>
      <div ref={panel}>{children}</div>
    </details>
  );
}
