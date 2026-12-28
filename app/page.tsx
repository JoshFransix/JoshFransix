import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { SwarmLoader } from "@/components/swarm/SwarmLoader";
import { Projects } from "@/components/projects/Projects";
import { site } from "@/data/site";
import { socials } from "@/data/socials";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.title,
  description: site.description,
  sameAs: socials.map(({ url }) => url),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <a
        href="#projects"
        className="fixed -top-16 left-4 z-50 bg-foreground px-4 py-2.5 text-background focus:top-3"
      >
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <SwarmLoader />
    </>
  );
}
