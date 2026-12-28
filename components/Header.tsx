"use client";

import { useEffect, useState } from "react";
import { sections, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

function currentSection() {
  const { scrollHeight } = document.documentElement;
  if (window.innerHeight + window.scrollY > scrollHeight - 60) return "contact";

  let current = "";
  for (const { id } of sections) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top < window.innerHeight * 0.4) current = id;
  }
  return current;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      setActive(currentSection());
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-2.5 z-40 px-3">
      <div
        className={`pointer-events-auto mx-auto flex min-h-[58px] max-w-page items-center gap-2.5 rounded-2xl border pl-3.5 pr-2 transition duration-300 md:min-h-[64px] md:gap-5 md:px-6 ${
          scrolled
            ? "border-border bg-card shadow-[0_6px_24px_rgba(10,20,50,0.07)]"
            : "border-transparent"
        }`}
      >
        <a
          href="#top"
          aria-label="JF, back to top"
          className="mr-auto flex min-h-[44px] min-w-[44px] items-center text-[19px] font-bold"
        >
          JF
        </a>
        <nav aria-label="Main" className="hidden gap-1 text-[15px] md:flex">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="group relative flex min-h-[44px] items-center px-3 text-muted transition-colors hover:text-foreground aria-[current]:text-foreground"
            >
              {label}
              <span className="absolute inset-x-3 bottom-1.5 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
            </a>
          ))}
        </nav>
        <a
          href={site.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="button-outline"
          data-umami-event="resume-click"
        >
          Resume
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
