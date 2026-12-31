import About from "@/components/About";
import CodingSkills from "@/components/CodingSkills";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Aviprit Shah",
          jobTitle: "Software Developer",
          sameAs: ["https://github.com/programmer765", "https://www.linkedin.com/in/aviprit-shah-5bb23a190/"],
        }) }} />
        <Hero />
        <About />
        <TechStack />
        <CodingSkills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
