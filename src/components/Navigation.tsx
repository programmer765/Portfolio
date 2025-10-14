"use client"
import React from 'react'
import 
{ 
  LuMoon as Moon, 
  LuDownload as Download 
} from 'react-icons/lu';
import { useTheme } from 'next-themes';
import { motion } from 'motion/react';

const fileUrl = "https://drive.google.com/file/d/1AOaebOCzC2lVwsxo6eXLx2RuTC5lNUJP/view?usp=sharing";

const Navigation = () => {

  const { theme, setTheme } = useTheme();

  const getDirectDriveLink = (shareLink: string) => {
    try {
      const fileId = shareLink.match(/\/d\/(.*?)\//);
      if (fileId && fileId[1]) {
        return `https://drive.google.com/uc?export=download&id=${fileId[1]}`;
      }
      throw new Error("Invalid Google Drive link");
    }
    catch (error) {
      console.error("Error extracting file ID:", error);
      return null;
    }
  }

  const handleDownload = () => {
    const downloadUrl = getDirectDriveLink(fileUrl);
    if (downloadUrl) {
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = 'Aviprit_Shah_Resume.pdf'; // a default resume name
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }


  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const classNamesForLinks = "text-gray-600 hover:text-black transition-colors duration-fast hover:cursor-pointer";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-[#00000012] shadow-[1px_1px_30px_-20px]">
      <div className="px-6">
        <div className="flex items-center justify-between py-4">
          <motion.button
            className="flex items-center gap-2 px-4 py-2 border border-[#ffd100] rounded-xl bg-[#ffd903] hover:cursor-pointer shadow-[1px_2px_19px_-2px_rgba(0,0,0,0.25)]"
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.1}
            }}
            transition={{ duration: 0.5}}
            onClick={handleDownload}
            >
            <div className="text-sm font-semibold font-mono">
              RESUME
            </div>
            <Download  />
          </motion.button>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className={classNamesForLinks}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('techStack')}
              className={classNamesForLinks}
            >
              Tech Stack
            </button>
            <button
              onClick={() => scrollToSection('codingProfiles')}
              className={classNamesForLinks}
            >
              Coding Profiles
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className={classNamesForLinks}
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('experience')}
              className={classNamesForLinks}
            >
              Experience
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
              className="border bg-[#fff] px-4 py-2 text-black font-medium rounded-2xl hover:bg-[#393939] hover:text-white hover:cursor-pointer transition-colors duration-fast"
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