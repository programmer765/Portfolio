"use client"

import React, { useState } from 'react'
import 
{
  LuExternalLink as ExternalLink,
  LuGithub as Github
} from "react-icons/lu";
import TiltedCard from './ui/TiltedCard';
import { motion } from 'motion/react';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  left: string;
}

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number>(0);

  const projects : Project[] = [
    {
      id: 1,
      title: "Entertainment App",
      description: "A react and api based app for browsing latest movies and TV shows",
      technologies: ["React", "The Movie DB API", "Tailwind CSS"],
      githubUrl: "https://github.com/programmer765/movie-details-provider-app",
      liveUrl: "https://wondrous-cajeta-3377ab.netlify.app/",
      imageUrl: "/Entertainment_app.png",
      left: "left-20"
    },
    {
      id: 2,
      title: "LunaticyType",
      description: "A full stack app for knowing your typing speed and accuracy and also compete with others",
      technologies: ["React", "Turborepo", "Node.js", "TypeScript", "PostgreSQL", "WebSockets", "Supabase realtime", "Framer Motion"],
      githubUrl: "https://github.com/programmer765/lunatictype",
      liveUrl: "https://lunatictype.netlify.app",
      imageUrl: "/LunaticType.png",
      left: "left-23"
    },
    {
      id: 3,
      title: "Muviduvi",
      description: "A simple web app to demonstrate companies products.",
      technologies: ["React", "CSS Modules"],
      githubUrl: "https://github.com/programmer765/muviduvi",
      liveUrl: "http://muviduvi.web.app/",
      imageUrl: "/Muviduvi.png",
      left: "left-26"
    }
  ]

  return (
    <section id="projects" className="scroll-mt-20 py-8 flex justify-center bg-gray-100">
      <div className="container px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Projects
        </h2>

        <div className="flex justify-center gap-4 flex-wrap">
          {projects.map((project, index) => (
            <div 
              className='text-center transition-colors duration-200 border border-gray-300 px-4 py-6 rounded-lg bg-gray-200 max-w-[30rem] hover:shadow-lg' 
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(0)}
              key={project.id}>
              <div className='py-1 pb-2'>
                <TiltedCard 
                  key={project.id}
                  imageSrc={project.imageUrl}
                  captionText={project.title}
                  displayOverlayContent={true}
                  overlayContent={
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.2, duration: 0.6 }}
                      viewport={{ once: true }}
                      className={`relative ${project.left} top-8 px-2 font-medium bg-gray-100 rounded  text-gray-800 shadow-lg`}>
                      {project.title}
                    </motion.div>
                  }
                />
              </div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className={`mt-4 text-sm md:text-base py-2 pb-3 ${hoveredProject === project.id ? 'text-black' : 'text-gray-700'} hover:cursor-default transition-colors duration-200`}
              >
                {project.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className='py-2'
              >
                {
                  project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="inline-block bg-gray-300 text-gray-800 text-xs font-medium mr-2 px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))
                }
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className='pt-6 flex justify-center gap-6'
              >
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-600 border border-gray-800 rounded-lg px-2 py-0.5 hover:bg-gray-800 hover:text-white transition-colors duration-200">
                  <Github className='inline relative top-[-2px] w-5 h-4' />
                  GitHub
                </a>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gray-600 border border-gray-800 rounded-lg px-1.5 py-0.5 hover:bg-gray-800 hover:text-white transition-colors duration-200">
                  <ExternalLink className='inline relative top-[-2px] w-5 h-4' />
                  Live Demo
                </a>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects