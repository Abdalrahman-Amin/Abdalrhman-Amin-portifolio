import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";

const About = dynamic(() =>
  import("@/components/sections/About").then((m) => m.About)
);
const Skills = dynamic(() =>
  import("@/components/sections/Skills").then((m) => m.Skills)
);
const Projects = dynamic(() =>
  import("@/components/sections/Projects").then((m) => m.Projects)
);
const Experience = dynamic(() =>
  import("@/components/sections/Experience").then((m) => m.Experience)
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((m) => m.Contact)
);

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
