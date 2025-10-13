"use client"
import React from 'react'


interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string[];
  technologies: string[];
}


const Experience = () => {

  const experiences: ExperienceItem[] = [
    {
      id: 1,
      company: "Tech Innovators Inc.",
      position: "Senior Frontend Developer",
      duration: "Jan 2022 - Present",
      location: "San Francisco, CA",
      description: [
        "Led development of customer-facing web applications serving 100K+ users",
        "Implemented modern React architecture reducing load times by 40%",
        "Mentored junior developers and established coding best practices",
        "Collaborated with design and product teams to deliver pixel-perfect UIs"
      ],
      technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "GraphQL"]
    },
  ]

  return (
    <section id="experience" className="section-padding bg-surface-elevated">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
          Work Experience
        </h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />
          
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div key={experience.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-accent rounded-full border-4 border-surface hidden md:block" />
                
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience