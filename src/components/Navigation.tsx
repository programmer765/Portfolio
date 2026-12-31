"use client";

import { useState } from "react";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";

const sections = [
  ["about", "About"],
  ["techStack", "Tech Stack"],
  ["codingProfiles", "Coding Profiles"],
  ["projects", "Projects"],
  ["experience", "Experience"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Main" onKeyDown={event => {
      if (event.key === "Escape") setOpen(false);
    }} className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="flex items-center justify-between gap-2 py-4 px-3 sm:px-6 max-w-7xl mx-auto">
        <a href="https://drive.google.com/uc?export=download&id=1AOaebOCzC2lVwsxo6eXLx2RuTC5lNUJP"
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#ffd903] text-sm font-semibold font-mono shadow-sm">
          RESUME <LuDownload />
        </a>
        <button type="button" aria-expanded={open} aria-controls="sections" aria-label="Menu"
          className="lg:hidden p-2 text-xl" onClick={() => setOpen(!open)}>
          {open ? <LuX /> : <LuMenu />}
        </button>
        <div id="sections" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-white px-6 py-3 shadow lg:static lg:flex lg:flex-row lg:gap-6 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              className="py-2 text-gray-600 hover:text-black hover:underline">{label}</a>
          ))}
        </div>
        <a href="#contact" onClick={() => setOpen(false)}
          className="border px-3 py-2 text-sm font-medium rounded-2xl hover:bg-gray-800 hover:text-white">
          Get in touch
        </a>
      </div>
    </nav>
  );
}
