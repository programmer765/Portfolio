"use client"
import React from 'react'
import { IconType } from 'react-icons/lib';
import 
{ 
  LuCode as Code,
  LuGlobe as Globe,
  LuPalette as Palette,
  LuSmartphone as Smartphone,
  LuServer as Server,
  LuDatabase as Database, 
  LuGitBranch as GitBranch,
  LuSettings as Settings,
  LuCloud as Cloud,
  LuZap as Zap,
  LuMonitor as Monitor
} from "react-icons/lu";

interface TechItem {
  name: string;
  icon: IconType;
  category: string;
}

const TechStack = () => {

  const techStack: TechItem[] = [
    // Frontend
    { name: "React", icon: Code, category: "Frontend" },
    { name: "TypeScript", icon: Code, category: "Frontend" },
    { name: "Next.js", icon: Globe, category: "Frontend" },
    { name: "Tailwind CSS", icon: Palette, category: "Frontend" },
    { name: "React Native", icon: Smartphone, category: "Frontend" },
    
    // Backend
    { name: "Node.js", icon: Server, category: "Backend" },
    { name: "Express.js", icon: Server, category: "Backend" },
    { name: "Python", icon: Code, category: "Backend" },
    { name: "PostgreSQL", icon: Database, category: "Backend" },
    { name: "MongoDB", icon: Database, category: "Backend" },
    
    // Tools & DevOps
    { name: "Git", icon: GitBranch, category: "Tools" },
    { name: "Docker", icon: Settings, category: "Tools" },
    { name: "AWS", icon: Cloud, category: "Tools" },
    { name: "Vercel", icon: Zap, category: "Tools" },
    { name: "VS Code", icon: Monitor, category: "Tools" },
  ];

  const categories = ["Frontend", "Backend", "Tools"];

  return (
    <section className="section-padding bg-surface-elevated">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
          Tech Stack
        </h2>
        
        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="text-xl font-semibold text-accent mb-6 text-center">
                {category}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {techStack
                  .filter((tech) => tech.category === category)
                  .map((tech) => {
                    const IconComponent = tech.icon;
                    return (
                      <div
                        key={tech.name}
                        className="group flex flex-col items-center p-6 bg-surface rounded-lg border border-border card-hover"
                      >
                        <IconComponent className="tech-icon mb-3" />
                        <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors duration-200">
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