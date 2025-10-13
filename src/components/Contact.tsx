"use client"
import React from 'react'
import 
{
  LuMapPin as MapPin,
  LuMail as Mail,
  LuGithub as Github,
  LuLinkedin as Linkedin
} from "react-icons/lu";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary text-center mb-12">
          Get In Touch
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-4">
                Let's work together
              </h3>
              <p className="text-text-secondary leading-relaxed">
                I'm always open to discussing new opportunities, interesting projects, 
                or just having a chat about technology and development. Feel free to reach out!
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <a 
                  href="mailto:your.email@example.com"
                  className="text-text-secondary hover:text-accent transition-colors duration-fast"
                >
                  your.email@example.com
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-text-secondary">San Francisco, CA</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-surface-elevated rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-all duration-fast group"
              >
                <Github className="w-5 h-5 text-text-secondary group-hover:text-accent" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 bg-surface-elevated rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-all duration-fast group"
              >
                <Linkedin className="w-5 h-5 text-text-secondary group-hover:text-accent" />
              </a>
              <a 
                href="mailto:your.email@example.com"
                className="p-3 bg-surface-elevated rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-all duration-fast group"
              >
                <Mail className="w-5 h-5 text-text-secondary group-hover:text-accent" />
              </a>
            </div>
          </div>
          
          {/* Contact Form */}
          
        </div>
      </div>
    </section>
  )
}

export default Contact