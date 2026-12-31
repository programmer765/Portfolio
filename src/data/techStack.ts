import { IconType } from 'react-icons/lib';
import
{
  LuPalette as Palette,
  LuServer as Server,
  LuDatabase as Database,
  LuGitBranch as GitBranch,
} from "react-icons/lu";

import
{
  FaReact as ReactIcon,
  FaNodeJs as NodeJs,
  FaPython as Python,
  FaAws as Aws,
  FaDocker as Docker,
  FaJava as Java,
} from "react-icons/fa";

import {
  SiTypescript as Typescript,
  SiMongodb as Mongodb,
  SiPostgresql as Postgresql,
  SiVercel as Vercel,
  SiExpress as Express,
  SiCplusplus as Cplusplus,
  SiJavascript as Javascript,
  SiGooglecloud as GoogleCloud,
  SiNetlify as Netlify
} from "react-icons/si";
import { RiNextjsFill as Next } from "react-icons/ri";
import { VscVscode as Vscode } from "react-icons/vsc";

interface TechItem {
  name: string;
  icon: IconType;
  category: string;
}

export const techStack: TechItem[] = [
  // Frontend
  { name: "React", icon: ReactIcon, category: "Frontend" },
  { name: "TypeScript", icon: Typescript, category: "Frontend" },
  { name: "Next.js", icon: Next, category: "Frontend" },
  { name: "Tailwind CSS", icon: Palette, category: "Frontend" },


  // Backend
  { name: "Node.js", icon: NodeJs, category: "Backend" },
  { name: "Express.js", icon: Express, category: "Backend" },
  { name: "Python", icon: Python, category: "Backend" },
  { name: "PostgreSQL", icon: Postgresql, category: "Backend" },
  { name: "MongoDB", icon: Mongodb, category: "Backend" },
  { name: "RESTful APIs", icon: Server, category: "Backend" },
  { name: "SQLlite", icon: Database, category: "Backend" },
  { name: "C++", icon: Cplusplus, category: "Backend" },
  { name: "Java", icon: Java, category: "Backend" },
  { name: "JavaScript", icon: Javascript, category: "Backend" },


  // Tools & DevOps
  { name: "Git", icon: GitBranch, category: "Tools" },
  { name: "Docker", icon: Docker, category: "Tools" },
  { name: "AWS", icon: Aws, category: "Tools" },
  { name: "Google Cloud", icon: GoogleCloud, category: "Tools" },
  { name: "Vercel", icon: Vercel, category: "Tools" },
  { name: "Netlify", icon: Netlify, category: "Tools" },
  { name: "VS Code", icon: Vscode, category: "Tools" },
];

export const categories = ["Frontend", "Backend", "Tools"];
