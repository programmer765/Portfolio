import Image from 'next/image';
import React from 'react'
import TextType from './ui/TextType';
import { LuArrowDown as ArrowDown } from 'react-icons/lu';


const Hero = () => {

  return (
    <section className="relative min-h-screen pt-24 pb-20 px-5 gap-8 flex flex-col lg:flex-row items-center justify-center bg-gray-100 mb-4">
      <div className='w-48 sm:w-64 xl:w-80 shrink-0'>
        <Image src="/github_pic.png" width={400} height={400} priority sizes="(min-width: 1280px) 320px, (min-width: 640px) 256px, 192px" alt="Aviprit Shah" className='rounded-[50%]' />
      </div>

      <div className="relative w-full max-w-2xl min-w-0 z-10 text-center">
        <div className="space-y-6">
          <h1 className="text-[clamp(1.5rem,8.5vw,2.25rem)] sm:text-5xl xl:text-7xl leading-tight font-bold tracking-tight">
            <span className="sr-only">Aviprit Shah, Software Developer</span>
            <TextType as="span" aria-hidden="true"
              text={["Hello, I'm Aviprit", "a Developer", "a Contributor", "a Learner", "a tech Enthusiast"]} 
              typingSpeed={75} 
              pauseDuration={1500} 
              showCursor={true} 
              cursorCharacter="_" 
              className="text-black align-top"
              textColors={["black", "black", "black", "black", "black"]}
            />
          </h1>
          
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-balance">
            I build full-stack applications, improve backend performance, and contribute to open-source projects.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <a href="#projects"
              className="bg-[#393939] px-6 py-3 border rounded-2xl text-white font-medium hover:bg-[#505050] hover:cursor-pointer transition-colors duration-fast"

            >
              View My Work
            </a>
            <a href="#contact"
              className="border rounded-2xl px-6 py-3 font-medium hover:bg-[#393939] hover:text-white hover:cursor-pointer transition-colors duration-fast"
            >
              Get In Touch
            </a>
          </div>
        </div>
        
        <a href="#about" aria-label="About me"
          className="inline-block relative top-10 hover:cursor-pointer transition-colors duration-fast animate-bounce"
        >
          <ArrowDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  )
}

export default Hero