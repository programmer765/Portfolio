interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

export const projects : Project[] = [
  {
    id: 1,
    title: "Entertainment App",
    description: "Browse recent films and TV shows using data from The Movie Database.",
    technologies: ["React", "The Movie DB API", "Tailwind CSS"],
    githubUrl: "https://github.com/programmer765/movie-details-provider-app",
    liveUrl: "https://wondrous-cajeta-3377ab.netlify.app/",
    imageUrl: "/Entertainment_app.png",
  },
  {
    id: 2,
    title: "LunaticType",
    description: "Measure typing speed and accuracy and compete with other players in real time.",
    technologies: ["React", "Turborepo", "Node.js", "TypeScript", "PostgreSQL", "WebSockets", "Supabase realtime", "Framer Motion"],
    githubUrl: "https://github.com/programmer765/lunatictype",
    liveUrl: "https://lunatictype.netlify.app",
    imageUrl: "/LunaticType.png",
  },
  {
    id: 3,
    title: "Muviduvi",
    description: "A product showcase built with React and CSS Modules.",
    technologies: ["React", "CSS Modules"],
    githubUrl: "https://github.com/programmer765/muviduvi",
    liveUrl: "https://muviduvi.web.app/",
    imageUrl: "/Muviduvi.png",
  }
]
