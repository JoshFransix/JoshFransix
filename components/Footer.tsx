import { site } from "@/data/site";
import { socials } from "@/data/socials";

export function Footer() {
  return (
    <footer className="border-t border-border text-sm">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-[22px] px-4 py-3 md:px-6">
        <span className="mr-auto py-2.5 text-muted">
          &copy; {new Date().getFullYear()} {site.name}
        </span>
        {socials.map(({ name, url }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event={`contact-${name.toLowerCase()}-click`}
            className="flex min-h-[44px] items-center transition-colors hover:text-accent"
          >
            {name}
          </a>
        ))}
      </div>
    </footer>
  );
}
