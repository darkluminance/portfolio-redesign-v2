export interface WorkExperience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
  stacks: string[];
}

export const workExperiences: WorkExperience[] = [
  {
    company: "Enosis Solutions",
    position: "Senior Software Engineer",
    location: "Dhaka, Bangladesh",
    startDate: "March 2026",
    endDate: "Present",
    highlights: [
      "Developing an interactive voice agent that can present slides in a meet call, answer questions, and provide relevant information using a RAG system integrated with open source STT and TTS models",
      "Implemented a RAG (Retrieval-Augmented Generation) system for a large-scale knowledge base, enabling efficient information retrieval and generation of contextually relevant responses", 
      "Designed and implemented auditable and scalable data pipelines for large-scale data processing and analytics",
      "Created vector embeddings for the knowledge base using open source embedding models, and integrated them with a vector database for efficient retrieval",
    ],
    stacks: ["Python", "Django", "React", "AWS", "Tailwind", "Qdrant", "PageIndex", "PGVector", "LangChain", "RAG", "PlayWright"]
  },
  {
    company: "Enosis Solutions",
    position: "Software Engineer",
    location: "Dhaka, Bangladesh",
    startDate: "Feb 2024",
    endDate: "Feb 2026",
    highlights: [
      "Architected and optimized movement and alignment systems for a multi-platform (AR/VR/Web) 3D SaaS AR/VR product using Three.js and Node.js",
      "Enhanced controller-picking and rendering algorithms, improving performance by 5x across VR/AR modes",
      "Contributed to a Python (Django)-React-based dental management application, focusing on logging, deployment, code cleaning, and feature development",
      "Refactored drag-and-drop movement logic, boosting efficiency by 15% across VR and non-VR environments"
    ],
    stacks: ["Vue", "Three.js", "Node.js", "Python", "Django", "React", "AWS", "Tailwind CSS", "AR/VR"]
  },
  {
    company: "Reddot Digital Ltd.",
    position: "Software Engineer",
    location: "Dhaka, Bangladesh",
    startDate: "March 2023",
    endDate: "Jan 2024",
    highlights: [
      "Developed a microservice-based fintech reporting system with download options using Spring Boot and Nuxt.js, enabling real-time insights into transactions, balances, and account activities",
      "Designed APIs and data models enabling real-time financial reporting and insights for thousands of users",
      "Recognized as the Star Developer (Q3 2023) for outstanding contributions to fintech solutions",
      "Worked cross-functionally in agile teams, participating in design discussions, QA, and release cycles"
    ],
    stacks: ["Spring Boot", "Nuxt.js", "Microservices", "REST APIs", "Tailwind CSS"]
  }
];

