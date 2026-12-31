"use client"
import React from 'react'
import { motion } from 'motion/react';
import { experiences } from "@/data/experiences";

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-20 py-8 mb-4">
      <div className="">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Work Experience
        </h2>
        
        <div className="relative max-w-6xl mx-auto px-4 md:px-22">
          {/* Timeline line */}
          <div className="hidden absolute left-30 top-0 bottom-0 w-px border border-gray-700 md:block" />
          
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div key={experience.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 rounded-full border-4 bg-gray-700 hidden md:block" />
                
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className='md:ml-20 md:pl-16 border border-gray-300 rounded-lg p-6 bg-gray-50 hover:shadow-lg transition-shadow duration-200'>
                  <h3 className="text-xl font-semibold ">
                    {experience.position} @ {experience.company}
                  </h3>
                  <p className="text-sm text-gray-800 mb-2">
                    {experience.duration} | {experience.location}
                  </p>
                  <ul className="list-disc list-inside mb-2 text-gray-700">
                    {experience.description.map((point, idx) => (
                      <li key={idx} className="mb-1 ">{point}</li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience