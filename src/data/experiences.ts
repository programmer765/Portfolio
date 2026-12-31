interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: "Kalpkriti",
    position: "Backend Developer",
    duration: "Aug 2023 - Dec 2024",
    location: "Remote",
    description: [
      "I successfully delivered 20+ APIs",
      "Independently managed and optimized servers, and set up virtual machines (VMs) for various environments",
      "Through in-depth debugging and performance optimization, I reduced server costs by 50%",
      "Collaborated with designers and frontend developers to implement new features and improve user experience",
      "Lowered average CPU usage from 80% to 40%",
      "Improved API response times from 1.2 seconds to 0.2 seconds",
      "Made significant contributions to the company’s core products",
      "Often worked beyond regular hours and collaborated directly with the CEO to ensure smooth operations and timely delivery."
    ],
    technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "MongoDB", "Express.js", "Node.js", "Docker", "GCP", "Azure", "PM2", "Github", "Linux", "Shell Scripting", "Apache"],
  },
]
