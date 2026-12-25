import { headlineWords, site } from "@/data/site";

const spoken = `${headlineWords.slice(0, -1).join(", ")} and ${headlineWords.at(-1)}.`;

export function Hero() {
  return (
    <section
      id="top"
      className="page-section flex min-h-[min(92svh,720px)] flex-col items-center justify-center pt-[88px] text-center md:min-h-[min(100svh,820px)]"
    >
      <p className="mb-2 font-mono text-sm text-accent">Hello, my name is</p>
      <h1 className="text-[clamp(38px,11.6vw,60px)] font-bold leading-[1.08] tracking-[-0.04em] md:text-[clamp(40px,7.4vw,92px)]">
        {site.name}.
        <span className="mt-[0.12em] block whitespace-nowrap text-[0.7em] text-muted md:text-[0.76em]">
          I build{" "}
          <span className="text-accent" aria-hidden="true">
            {headlineWords[0]}.
          </span>
          <span className="sr-only">{spoken}</span>
        </span>
      </h1>
      <p className="mb-[30px] mt-6 max-w-[34em] text-balance text-[clamp(17px,1.5vw,20px)] leading-relaxed text-muted">
        {site.description}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href="#projects" className="button-primary min-h-[48px] text-base">
          See projects
        </a>
        <a href="#contact" className="button-outline min-h-[48px] text-base">
          Get in touch
        </a>
      </div>
    </section>
  );
}
