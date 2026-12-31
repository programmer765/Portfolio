"use client"
import React from 'react'
import { IconType } from 'react-icons/lib';
import 
{ 
  LuPalette as Palette,
  LuServer as Server,
  LuDatabase as Database, 
  LuGitBranch as GitBranch,
} from "react-icons/lu";

import 
{
  FaReact as ReactIcon,
  FaNodeJs as NodeJs,
  FaPython as Python,
  FaAws as Aws,
  FaDocker as Docker,
  FaJava as Java,
} from "react-icons/fa";

import { 
  SiTypescript as Typescript,
  SiMongodb as Mongodb,
  SiPostgresql as Postgresql,
  SiVercel as Vercel,
  SiExpress as Express,
  SiCplusplus as Cplusplus,
  SiJavascript as Javascript,
  SiGooglecloud as GoogleCloud,
  SiNetlify as Netlify
} from "react-icons/si";
import { RiNextjsFill as Next } from "react-icons/ri";
import { VscVscode as Vscode } from "react-icons/vsc";


interface TechItem {
  name: string;
  icon: IconType;
  category: string;
}

const TechStack = () => {

  const techStack: TechItem[] = [
    // Frontend
    { name: "React", icon: ReactIcon, category: "Frontend" },
    { name: "TypeScript", icon: Typescript, category: "Frontend" },
    { name: "Next.js", icon: Next, category: "Frontend" },
    { name: "Tailwind CSS", icon: Palette, category: "Frontend" },

    
    // Backend
    { name: "Node.js", icon: NodeJs, category: "Backend" },
    { name: "Express.js", icon: Express, category: "Backend" },
    { name: "Python", icon: Python, category: "Backend" },
    { name: "PostgreSQL", icon: Postgresql, category: "Backend" },
    { name: "MongoDB", icon: Mongodb, category: "Backend" },
    { name: "RESTful APIs", icon: Server, category: "Backend" },
    { name: "SQLlite", icon: Database, category: "Backend" },
    { name: "C++", icon: Cplusplus, category: "Backend" },
    { name: "Java", icon: Java, category: "Backend" },
    { name: "JavaScript", icon: Javascript, category: "Backend" },


    // Tools & DevOps
    { name: "Git", icon: GitBranch, category: "Tools" },
    { name: "Docker", icon: Docker, category: "Tools" },
    { name: "AWS", icon: Aws, category: "Tools" },
    { name: "Google Cloud", icon: GoogleCloud, category: "Tools" },
    { name: "Vercel", icon: Vercel, category: "Tools" },
    { name: "Netlify", icon: Netlify, category: "Tools" },
    { name: "VS Code", icon: Vscode, category: "Tools" },
  ];

  const categories = ["Frontend", "Backend", "Tools"];

  return (
    <section id='techStack' className="scroll-mt-20 py-8 bg-gray-100 pb-12">
      <div className="">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Tech Stack
        </h2>
        
        <div className="space-y-12 px-4 max-w-6xl mx-auto">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="text-xl font-semibold text-accent mb-6 text-center">
                {category}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
                {techStack
                  .filter((tech) => tech.category === category)
                  .map((tech) => {
                    const IconComponent = tech.icon;
                    return (
                      <div
                        key={tech.name}
                        className="flex flex-col items-center text-gray-500 p-3 sm:p-6 bg-white rounded-lg border border-gray-200 
                        hover:shadow-lg hover:cursor-default hover:text-black transition-shadow duration-200"
                      >
                        <IconComponent className="mb-3" />
                        <span className="text-sm font-medium transition-colors duration-200">
                          {tech.name}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack