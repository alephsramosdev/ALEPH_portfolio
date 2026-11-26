import { PageTransition } from "@/components/layout/page-transition";
import { About } from "@/components/sections/about/about";
import { Contact } from "@/components/sections/contact/contact";
import { Hero } from "@/components/sections/hero/hero";
import { Projects } from "@/components/sections/projects/projects";
import { Skills } from "@/components/sections/skills/skills";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </PageTransition>
  );
}
