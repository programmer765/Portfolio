"use client"
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
    </div>
  );
}
