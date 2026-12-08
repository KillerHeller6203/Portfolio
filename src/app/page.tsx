import { About } from "@/components/sections/about";
import { Contact, Footer } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Focus } from "@/components/sections/focus";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import { Projects } from "@/components/sections/projects";
import { Ruxip } from "@/components/sections/ruxip";
import { Skills } from "@/components/sections/skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Focus />
        <Ruxip />
        <Projects />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
