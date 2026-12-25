import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { SwarmLoader } from "@/components/swarm/SwarmLoader";
import { Projects } from "@/components/projects/Projects";

export default function Home() {
  return (
    <>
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
