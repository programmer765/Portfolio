"use client"
import Image from 'next/image';
import React from 'react'
import TextType from './ui/TextType';
import { LuArrowDown as ArrowDown } from 'react-icons/lu';


const Hero = () => {

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gray-100 mb-4">
      <div className='rounded-[50%]'>
        <img src="/github_pic.jpeg" alt="profile pic" className='rounded-[50%]' />
      </div>

      <div className="relative z-10 text-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <TextType 
              text={["Hello, I'm Aviprit", "a Developer", "a Contributor", "a Learner", "a tech Enthusiast"]} 
              typingSpeed={75} 
              pauseDuration={1500} 
              showCursor={true} 
              cursorCharacter="_" 
              className='text-black'
              textColors={["black", "black", "black", "black", "black"]}
            />
          </h1>
          
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-balance">
            A passionate developer who loves building impactful projects and contributing to the open-source community. While learning and growing every day.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <button 
              onClick={() => scrollToSection('projects')}
              className="bg-[#393939] px-6 py-3 border rounded-2xl text-white font-medium hover:bg-[#505050] hover:cursor-pointer transition-colors duration-fast"

            >
              View My Work
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="border rounded-2xl px-6 py-3 font-medium hover:bg-[#393939] hover:text-white hover:cursor-pointer transition-colors duration-fast"
            >
              Get In Touch
            </button>
          </div>
        </div>
        
        <button 
          onClick={() => scrollToSection('about')}
          className="relative top-10 hover:cursor-pointer transition-colors duration-fast animate-bounce"
        >
          <ArrowDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  )
}

export default Hero