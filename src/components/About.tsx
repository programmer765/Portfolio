"use client"
import React from 'react'

const About = () => {
  return (
    <section id="about" className="section-padding bg-surface">
      <div className="container-narrow">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
            About Me
          </h2>
          
          <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
            <p>
              I'm a passionate developer with a love for creating beautiful, functional, and user-friendly applications. 
              With expertise in modern web technologies, I enjoy turning complex problems into simple, elegant solutions.
            </p>
            
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
              or sharing knowledge with the developer community. I believe in continuous learning and staying 
              up-to-date with the latest industry trends.
            </p>
            
            <p>
              My goal is to create digital experiences that not only meet technical requirements but also 
              delight users and drive business success. Let's build something amazing together!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About