export const portfolio = {
  name: "Abdalrhman Amin",
  title: "Frontend Engineer",
  tagline:
    "Crafting performant, scalable web apps with clean code & intuitive UX.",
  location: "Cairo, Egypt 🇪🇬",
  email: "abdelrhmanmohamed421@gmail.com",
  github: "https://github.com/Abdalrahman-Amin",
  linkedin: "https://www.linkedin.com/in/abdalrhamanmuhammad",
  avatar: "/my-pic.JPG",

  about: `I'm a Frontend Engineer specializing in building performant, scalable web applications with modern JavaScript frameworks. I focus on creating intuitive user experiences while maintaining clean, maintainable codebases. Currently deep-diving into advanced React patterns, Next.js optimization, and modern web performance techniques.`,

  skills: {
    Frontend: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
    Styling: [
      "Tailwind CSS",
      "Styled Components",
      "SASS",
      "CSS-in-JS",
      "Responsive Design",
    ],
    "State & Data": [
      "Redux",
      "React Query",
      "Context API",
      "React Hook Form",
    ],
    "Backend & APIs": [
      "Node.js",
      "Express.js",
      "MongoDB",
      "RESTful APIs",
      "JWT Auth",
    ],
    Tooling: ["Git", "GitHub", "Vite", "Vercel", "npm/yarn", "Webpack"],
  },

  projects: [
    {
      id: "weatherdash-nextjs",
      title: "WeatherDash",
      description:
        "A modern weather dashboard built with Next.js 14 and TypeScript, featuring glassmorphism design, real-time weather data, city search, and dark/light mode toggle.",
      tech: ["Next.js", "TypeScript", "CSS"],
      github: "https://github.com/Abdalrahman-Amin/weatherdash-nextjs",
      live: null,
      featured: true,
    },
    {
      id: "natours-website",
      title: "Natours",
      description:
        "A stunning nature tours landing page showcasing advanced CSS & Sass techniques — animations, responsive grids, and modern layout patterns.",
      tech: ["HTML", "SCSS", "CSS Animations"],
      github: "https://github.com/Abdalrahman-Amin/natours-website",
      live: "https://natours-website-eight.vercel.app/",
      featured: true,
    },
    {
      id: "404NotFoundOnMap",
      title: "404 Not Found On Map",
      description:
        "An interactive map application built with React, TypeScript and Vite. Features city tracking, geolocation, auth context, and state management via useReducer.",
      tech: ["React", "TypeScript", "Vite"],
      github: "https://github.com/Abdalrahman-Amin/404NotFoundOnMap",
      live: null,
      featured: true,
    },
    {
      id: "popcorn",
      title: "Popcorn",
      description:
        "A React movie search app with custom hooks, letting users browse, rate, and track watched films with a clean UI.",
      tech: ["React", "JavaScript", "Vite"],
      github: "https://github.com/Abdalrahman-Amin/popcorn",
      live: null,
      featured: true,
    },
    {
      id: "wifi-lookup",
      title: "WiFi Lookup",
      description:
        "A TypeScript-powered tool to look up and manage WiFi networks with a clean, intuitive interface.",
      tech: ["TypeScript", "React"],
      github: "https://github.com/Abdalrahman-Amin/wifi-lookup",
      live: null,
      featured: false,
    },
    {
      id: "energica-react",
      title: "Energica React",
      description:
        "A modern React + TypeScript + Vite application built with ESLint and best-practice configurations.",
      tech: ["React", "TypeScript", "Vite"],
      github: "https://github.com/Abdalrahman-Amin/energica-react",
      live: null,
      featured: false,
    },
    {
      id: "problem-solving",
      title: "Problem Solving",
      description:
        "A collection of algorithmic solutions and data structure implementations written in C++.",
      tech: ["C++", "Algorithms", "Data Structures"],
      github: "https://github.com/Abdalrahman-Amin/problem-solving",
      live: null,
      featured: false,
    },
  ],

  experience: [
    {
      company: "ELARABY Group",
      role: "Frontend Developer",
      period: "Nov 2024 – Present",
      description:
        "Building and maintaining production web applications at one of Egypt's largest industrial conglomerates. Working on React & Next.js projects with a focus on performance, scalability, and developer experience.",
    },
    {
      company: "ELARABY Group",
      role: "Junior Frontend Developer",
      period: "Mar 2024 – Nov 2024",
      description:
        "Developed and shipped frontend features for internal and customer-facing applications. Collaborated with cross-functional teams using Git, implemented responsive UIs, and grew into modern React patterns.",
    },
  ],

  interests: [
    "Scalable frontend architectures",
    "Web performance & Core Web Vitals",
    "Modern UI/UX implementation",
    "Developer tooling & DX",
    "Cross-platform compatibility",
  ],
} as const;

export type Project = (typeof portfolio.projects)[number];
export type Experience = (typeof portfolio.experience)[number];
