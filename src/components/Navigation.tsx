"use client"
import React from 'react'
import { FaRegMoon } from 'react-icons/fa';
import { useTheme } from 'next-themes';


const Navigation = () => {

  const { theme, setTheme } = useTheme();

  // Assuming Button is a pre-defined component in your project


  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container-narrow">
        <div className="flex items-center justify-between py-4">
          <div className="text-xl font-semibold text-text-primary">
            Portfolio
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-text-secondary hover:text-text-primary transition-colors duration-fast"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-text-secondary hover:text-text-primary transition-colors duration-fast"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('experience')}
              className="text-text-secondary hover:text-text-primary transition-colors duration-fast"
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-text-secondary hover:text-text-primary transition-colors duration-fast"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              // variant="ghost"
              // size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-9 w-9"
            >
              {/* <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" /> */}
              <span className="sr-only">Toggle theme</span>
            </button>
            
            <button 
              // variant="outline" 
              // size="sm"
              onClick={() => scrollToSection('contact')}
              className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
            >
              Get in touch
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation