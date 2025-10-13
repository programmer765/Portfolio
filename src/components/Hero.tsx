"use client"
import React from 'react'


const Hero = () => {

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-subtle">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        // style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      <div className="relative z-10 container-narrow text-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold text-text-primary tracking-tight">
            <span className="block">Hello, I'm Aviprit</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto text-balance">
            A passionate developer crafting digital experiences with modern technologies
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <button 
              // size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-accent hover:bg-accent-hover text-accent-foreground font-medium"
            >
              View My Work
            </button>
            <button 
              // variant="outline" 
              // size="lg"
              onClick={() => scrollToSection('contact')}
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            >
              Get In Touch
            </button>
          </div>
          
          <div className="flex items-center justify-center gap-6 pt-8">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent transition-colors duration-fast"
            >
              {/* <Github className="w-6 h-6" /> */}
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent transition-colors duration-fast"
            >
              {/* <Linkedin className="w-6 h-6" /> */}
            </a>
            <a 
              href="mailto:your.email@example.com"
              className="text-text-secondary hover:text-accent transition-colors duration-fast"
            >
              {/* <Mail className="w-6 h-6" /> */}
            </a>
          </div>
        </div>
        
        <button 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-secondary hover:text-accent transition-colors duration-fast animate-bounce"
        >
          {/* <ArrowDown className="w-6 h-6" /> */}
        </button>
      </div>
    </section>
  )
}

export default Hero