import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { CopyButton } from "./CopyButton";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section
      id="contact"
      className="page-section grid gap-x-[clamp(32px,6vw,88px)] gap-y-8 pb-[90px] md:grid-cols-[1.25fr_1fr]"
    >
      <div>
        <SectionHeading number="04." title="Get in touch" />
        <p className="mb-4 mt-5 leading-relaxed">
          I&apos;m open to new roles and projects. Write here, or email me
          directly.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${site.email}`}
            data-umami-event="contact-email-click"
            className="flex min-h-[44px] items-center text-lg font-semibold underline decoration-1 underline-offset-[5px]"
          >
            {site.email}
          </a>
          <CopyButton text={site.email} />
        </div>
        <div
          data-swarm="hello"
          data-text="hello."
          aria-hidden="true"
          className="mt-5 h-[100px] max-w-[380px] motion-reduce:hidden md:h-[130px]"
        />
      </div>
      <ContactForm />
    </section>
  );
}
