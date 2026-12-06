import { Project } from "@/lib/project-types";

export const projects: Project[] = [
  {
    name: "Maze Visualizer",
    slug: "maze_generator",
    category: "Web Development",
    year: 2024,
    description: "A web-application that allows users to manually or automatically generate mazes and visualize solving, with ability to download the produced maze",
    githubURL: "https://github.com/darkluminance/maze-generator",
    demoURL: "https://projects-rye-mazegenerator.vercel.app",
    stacks: ["NextJS"],
    image: {
      version: 1730316426,
      public_id: "projects/maze_generator",
      format: "png",
      width: 1080,
      height: 1080
    }
  },
  {
    name: "Resume Builder",
    slug: "resume_builder",
    category: "Web Development",
    year: 2026,
    description: "A web application that allows users to build professional resumes with customizable sections including personal information, work experience, skills, projects, education, and custom sections. Features real-time preview and PDF export via LaTeX compilation.",
    githubURL: "https://github.com/darkluminance/portfolio-redesign-v2",
    demoURL: "https://raiyanabrar.netlify.app/resume-builder",
    stacks: ["NextJS", "TypeScript", "TailwindCSS", "Shadcn UI"],
    image: {
      version: 1767532548,
      public_id: "projects/resume_builder_ktambd",
      format: "png",
      width: 1080,
      height: 1080
    }
  },
  {
    name: "TrackGrad",
    slug: "trackgrad",
    category: "Web Development",
    year: 2025,
    description: "A management tool that allows users to track their higher studies application journey, with a middleware to prevent unauthorized API access, and a mail notification service to notify users of important events via mail. It is deployed in an AWS EC2 instance hosted using Docker.",
    githubURL: "https://github.com/darkluminance/higher-studies-application-tracker",
    demoURL: "http://138.2.100.236:3000/",
    stacks: ["Solid.JS", "Go", "PostgreSQL", "Docker", "AWS"],
    image: {
      version: 1794304176,
      public_id: "projects/trackgrad_wkebsu",
      format: "png",
      width: 1080,
      height: 1080
    }
  },
  {
    name: "Little Order",
    slug: "little-order",
    category: "Web Development",
    year: 2026,
    description: "An interactive 3D village that visualizes bubble, selection, and insertion sort. Two robots rearrange buildings by height as you play or step through each algorithm.",
    githubURL: "https://github.com/darkluminance/sorting-visualizer-3d",
    demoURL: "https://littleorder.vercel.app/",
    stacks: ["React", "TypeScript", "Three.js", "React Three Fiber"],
    image: {
      version: 1796532175,
      public_id: "projects/little-order_bh3d9e",
      format: "png",
      width: 1080,
      height: 1080
    }
  },
];

