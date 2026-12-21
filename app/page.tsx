import { Shell } from "@/components/Shell";
import { Hero } from "@/components/Hero";
import { Beliefs, Roadmap, Focus, Projects, Principles, Community, UpdatesPreview, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <Shell>
      <Hero />
      <Beliefs />
      <Focus />
      <Projects />
      <Roadmap />
      <Principles />
      <Community />
      <UpdatesPreview />
      <Contact />
    </Shell>
  );
}
