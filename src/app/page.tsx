"use client"
import About from "@/components/About";
import CodingSkills from "@/components/CodingSkills";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <TechStack />
      <CodingSkills />
      <Projects />
      <Experience />
      <Contact />
    </div>
  );
}
