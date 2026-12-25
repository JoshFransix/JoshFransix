import { countByKind, kinds } from "@/data/projects";
import { skills } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="page-section">
      <SectionHeading number="02." title="Skills" />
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
            <span className="mt-auto flex justify-between text-sm font-medium text-accent transition-colors duration-200 group-hover:text-inherit group-focus-visible:text-inherit md:text-[15px]">
              {countByKind(kind)} projects
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                &#8594;
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
