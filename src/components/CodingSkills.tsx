"use client"
import React from 'react'
import { IconType } from 'react-icons';
import 
{ 
  SiLeetcode as Leetcode,
  SiCodeforces as Codeforces,
  SiCodechef as Codechef,
  SiGeeksforgeeks as Geeksforgeeks
} from "react-icons/si";
import 
{ 
  LuTrophy as Trophy,
  LuCalendar as Calendar,
  LuTrendingUp as TrendingUp,
  LuExternalLink as ExternalLink
} from "react-icons/lu";


interface CodingPlatform {
  name: string;
  icon: IconType;
  rank: string;
  streak: number;
  problemsSolved: number;
  maxRating: number;
  color: string;
  showMetrics: ('streak' | 'problems' | 'rating')[];
  profileUrl: string;
}

const CodingSkills = () => {

  const codingPlatforms : CodingPlatform[] = [
    {
      name: "LeetCode",
      icon: Leetcode,
      rank: "Knight",
      streak: 1381,
      problemsSolved: 1628,
      maxRating: 2019,
      color: "#FFA116",
      showMetrics: ['streak', 'problems', 'rating'],
      profileUrl: "https://leetcode.com/u/Aviprit/"
    },
    {
      name: "GeeksForGeeks",
      icon: Geeksforgeeks,
      rank: "Pupil",
      streak: 1200,
      problemsSolved: 800,
      maxRating: 1500,
      color: "#32CD32",
      showMetrics: ['streak', 'problems', 'rating'],
      profileUrl: "https://www.geeksforgeeks.org/user/avipritshah/"
    },
    {
      name: "Codeforces",
      icon: Codeforces,
      rank: "Expert",
      streak: 0,
      problemsSolved: 1004,
      maxRating: 1621,
      color: "#00A1E4",
      showMetrics: ['problems', 'rating'],
      profileUrl: "https://codeforces.com/profile/programmer765"
    },
    {
      name: "Codechef",
      icon: Codechef,
      rank: "3 star",
      streak: 0,
      problemsSolved: 600,
      maxRating: 1967,
      color: "#000000",
      showMetrics: ['problems', 'rating'],
      profileUrl: "https://www.codechef.com/users/programmer275"
    },
  ]



  return (
    <section id='codingProfiles' className="scroll-mt-20 py-8 pb-12">
      <div className="">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Coding Achievements
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 max-w-5xl mx-auto">
          {codingPlatforms.map((platform) => {
            const IconComponent = platform.icon;
            return (
              <div
                key={platform.name}
                className="p-4 sm:p-6 bg-gray-100 rounded-lg border border-gray-200 hover:shadow-lg hover:cursor-default transition-shadow duration-200"
              >
                <div className="flex items-center justify-between flex-wrap mb-4">
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-6 h-6" style={{ color: platform.color }} />
                    <h3 className="text-lg font-semibold text-gray-600">
                      {platform.name}
                    </h3>
                  </div>
                  <span className="text-sm font-medium px-2 py-1 rounded">
                    {platform.rank}
                  </span>
                </div>
                
                <div className="space-y-3">
                  {platform.showMetrics.includes('streak') && platform.streak && (
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-600" />
                        <span className="text-sm text-gray-600">Daily Streak</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-600">
                        {platform.streak} days
                      </span>
                    </div>
                  )}
                  
                  {platform.showMetrics.includes('problems') && platform.problemsSolved && (
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-gray-600" />
                        <span className="text-sm text-gray-600">Problems Solved</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-600">
                        {platform.problemsSolved}
                      </span>
                    </div>
                  )}
                  
                  {platform.showMetrics.includes('rating') && platform.maxRating && (
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-gray-600" />
                        <span className="text-sm text-gray-600">Max Rating</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-600">
                        {platform.maxRating}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-border">
                  <a 
                    href={platform.profileUrl}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 hover:underline transition-colors duration-200"
                  >
                    <span>View Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-lg">
            <Trophy className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-accent">
              Total Problems Solved: {codingPlatforms
                .filter(p => p.problemsSolved)
                .reduce((sum, platform) => sum + (platform.problemsSolved || 0), 0)}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CodingSkills