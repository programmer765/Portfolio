"use client"

import React from 'react'
import 
{
  LuExternalLink as ExternalLink,
  LuGithub as Github
} from "react-icons/lu";
import TiltedCard from './ui/TiltedCard';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

const Projects = () => {

  const projects : Project[] = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with modern payment integration",
      longDescription: "Built a comprehensive e-commerce platform featuring user authentication, product catalog, shopping cart functionality, and secure payment processing using Stripe. Implemented admin dashboard for inventory management and order tracking.",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe API", "Tailwind CSS"],
      githubUrl: "https://github.com/yourusername/ecommerce-platform",
      liveUrl: "https://your-ecommerce-demo.vercel.app",
      imageUrl: "null"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management with real-time updates",
      longDescription: "Developed a team collaboration tool with real-time synchronization, drag-and-drop kanban boards, file attachments, and team messaging. Features include project templates, time tracking, and detailed analytics.",
      technologies: ["Next.js", "TypeScript", "Prisma", "WebSockets", "Framer Motion"],
      githubUrl: "https://github.com/yourusername/task-manager",
      liveUrl: "https://your-taskmanager-demo.vercel.app",
      imageUrl: "null"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Beautiful weather app with location-based forecasts",
      longDescription: "Created an intuitive weather application featuring current conditions, 7-day forecasts, interactive maps, and weather alerts. Includes geolocation support, multiple city tracking, and customizable dashboard widgets.",
      technologies: ["React", "OpenWeather API", "Chart.js", "PWA", "CSS Modules"],
      githubUrl: "https://github.com/yourusername/weather-dashboard",
      liveUrl: "https://your-weather-demo.vercel.app",
      imageUrl: "null"
    }
  ]

  return (
    <section id="projects" className="section-padding bg-surface">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
          Featured Projects
        </h2>
        
        <div className="grid gap-8 md:gap-12">
          {projects.map((project, index) => (
            <TiltedCard 
              key={project.id}
              imageSrc={project.imageUrl}
              overlayContent={
                <div>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="text-sm text-text-secondary">{project.description}</p>
                </div>
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects