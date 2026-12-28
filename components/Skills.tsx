import { countByKind, kinds } from "@/data/projects";
import { alsoUsed, skills } from "@/data/skills";
import { ArrowIcon } from "./ArrowIcon";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="page-section">
      <SectionHeading number="02." title="Skills" />
      <p className="mt-5 max-w-[36em] text-[17px] leading-relaxed">
        The tools change with the product. These are the ones I reach for most.
      </p>
      <div className="mt-7 grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
        {skills.map(({ kind, tools }) => (
          <a
            key={kind}
            href={`#projects-${kind}`}
            className="group flex flex-col rounded-[14px] border border-border bg-card px-3.5 py-4 transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:border-accent focus-visible:bg-accent focus-visible:text-on-accent md:min-h-[190px] md:px-5 md:pb-[18px] md:pt-[22px] lg:min-h-[270px]"
          >
            <h3 className="text-[21px] font-bold leading-tight tracking-tight md:text-[26px]">
              {kinds.find(({ id }) => id === kind)?.label}
            </h3>
            <p className="mb-3.5 mt-2 text-sm leading-relaxed text-muted transition-colors duration-200 group-hover:text-inherit group-focus-visible:text-inherit md:mb-[18px] md:mt-3.5 md:text-[15px]">
              {tools.join(", ")}
            </p>
            <span className="mt-auto flex items-center justify-between text-sm font-medium text-accent transition-colors duration-200 group-hover:text-inherit group-focus-visible:text-inherit md:text-[15px]">
              {countByKind(kind)} projects
              <ArrowIcon className="rotate-45 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </a>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-x-6 gap-y-3 md:flex-row md:items-baseline">
        <h3 className="flex-none font-medium">Also at home with</h3>
        <ul className="flex flex-wrap gap-2">
          {alsoUsed.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
