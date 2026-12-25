import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section
      id="about"
      className="page-section grid items-center gap-x-[clamp(32px,6vw,88px)] gap-y-8 md:grid-cols-[1.25fr_1fr]"
    >
      <div>
        <SectionHeading number="01." title="About" />
        <div className="mt-5 max-w-[36em] space-y-4 text-[17px] leading-relaxed">
          <p>
            I&apos;m a full-stack engineer who started on the frontend and kept
            going. I&apos;ve been the senior frontend engineer on iBloov and
            CornieHealth, and built BluLedger and JotLoom from database to
            screen.
          </p>
          <p>
            Lately I also write Solidity and build 3D for the browser. I care
            about code the next person can read, and pages that stay quick on an
            ordinary phone.
          </p>
        </div>
      </div>
      <div
        data-swarm="globe"
        aria-hidden="true"
        className="h-[220px] motion-reduce:hidden md:h-[280px]"
      />
    </section>
  );
}
