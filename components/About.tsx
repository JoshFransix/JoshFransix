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
            I&apos;m a senior full-stack engineer with more than six years of
            building web products for healthcare, events, payroll, finance and
            Web3.
          </p>
          <p>
            For companies, I&apos;ve worked on frontends people use to see a
            doctor, buy a ticket and run a pharmacy: CornieHealth, iBloov and
            PharmFlex. BluLedger, JotLoom and Let&apos;spin are mine from end to
            end, which means the interface, the API, the database, the contracts
            and the servers they run on.
          </p>
          <p>
            I care about code the next person can read, systems that hold up when
            something fails, and pages that stay quick on an ordinary phone.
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
