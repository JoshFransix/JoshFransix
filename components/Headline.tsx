"use client";

import { useEffect, useRef, useState } from "react";
import { headlineWords } from "@/data/site";
import { announceChange, onLive } from "./swarm/change";

const CHANGE_MS = 4200;
const spoken = `${headlineWords.slice(0, -1).join(", ")} and ${headlineWords.at(-1)}.`;

export function Headline() {
  const [index, setIndex] = useState(0);
  const line = useRef<HTMLSpanElement>(null);
  const first = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = () => {
      const reading = window.scrollY < window.innerHeight * 0.7;
      if (!document.hidden && reading) {
        setIndex((current) => (current + 1) % headlineWords.length);
      }
    };
    let timer = setInterval(next, CHANGE_MS);
    const listeners = new AbortController();
    // The word on screen gets its full time once the dots have taken it over.
    onLive(() => {
      clearInterval(timer);
      timer = setInterval(next, CHANGE_MS);
    }, listeners.signal);
    return () => {
      clearInterval(timer);
      listeners.abort();
    };
  }, []);

  // The first word holds the space for good and later words are centred with a
  // transform, so changing the word never moves the layout.
  useEffect(() => {
    if (!line.current || !first.current || !word.current) return;
    const spare = first.current.offsetWidth - word.current.offsetWidth;
    const fontSize = parseFloat(getComputedStyle(line.current).fontSize);
    line.current.style.transform = `translateX(${spare / 2 / fontSize}em)`;
    announceChange();

    const drawnBySwarm =
      document.documentElement.classList.contains("swarm-live");
    if (index !== shown.current && !drawnBySwarm) {
      word.current.animate(
        [
          { opacity: 0, transform: "translateY(0.25em)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }
    shown.current = index;
  }, [index]);

  return (
    <span
      ref={line}
      className="mt-[0.12em] block whitespace-nowrap text-[0.7em] text-muted transition-transform duration-1000 ease-[cubic-bezier(0.65,0,0.35,1)] md:text-[0.76em]"
    >
      I build{" "}
      <span aria-hidden="true" className="relative inline-block text-accent">
        <span ref={first} className="invisible">
          {headlineWords[0]}.
        </span>
        <span
          ref={word}
          data-swarm="word"
          data-text={`${headlineWords[index]}.`}
          className="absolute left-0 top-0"
        >
          {headlineWords[index]}.
        </span>
      </span>
      <span className="sr-only">{spoken}</span>
    </span>
  );
}
