export interface Project {
  title: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
  imageUrl: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
  bulletPoints: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[]; // Level out of 100
}

export interface PortfolioData {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email: string;
  };
  skills: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
}

export const portfolioConfig: PortfolioData = {
  name: "Naing Aung Lwin",
  title: "Full-Stack Software Engineer",
  tagline: "Building premium web applications with elegant interactions & robust architectures.",
  bio: "I am a passionate Full-Stack Developer specializing in crafting state-of-the-art web applications. With expertise in Next.js, Node.js, Go, and cloud architectures, I bridge the gap between high-fidelity front-end experiences and high-performance, scalable back-ends. I love animating interfaces and optimizing databases.",
  socials: {
    github: "https://github.com/naingaunglwin047",
    linkedin: "https://linkedin.com/in/naing-aung-lwin",
    twitter: "https://twitter.com/naing_aung_lwin",
    email: "naingaunglwin.dev@gmail.com",
  },
  skills: [
    {
      title: "Frontend Development",
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Framer Motion", level: 85 },
        { name: "Redux / Zustand", level: 88 },
      ],
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Node.js (Express/NestJS)", level: 92 },
        { name: "Go (Golang)", level: 80 },
        { name: "PostgreSQL / MySQL", level: 88 },
        { name: "MongoDB / Redis", level: 85 },
        { name: "REST APIs & GraphQL", level: 90 },
      ],
    },
    {
      title: "DevOps & Cloud",
      skills: [
        { name: "Docker", level: 85 },
        { name: "AWS (S3, EC2, Lambda)", level: 80 },
        { name: "CI/CD (GitHub Actions)", level: 82 },
        { name: "Vercel / Netlify", level: 95 },
        { name: "Git & Version Control", level: 92 },
      ],
    },
  ],
  projects: [
    {
      title: "ApexTask - AI Project Management Platform",
      description: "A collaborative Kanban & agile board with AI-driven sprint summaries and task estimations.",
      detailedDescription: "ApexTask is a Next.js 15 enterprise-grade project manager designed for modern agile teams. It features real-time synchronization, interactive charts, and integrations with LLMs to automatically write task descriptions, summarize sprint reviews, and estimate story points.",
      tags: ["Next.js", "Zustand", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "AI Integration"],
      githubUrl: "https://github.com/naingaunglwin047/apextask",
      liveUrl: "https://apextask.demo.dev",
      features: [
        "Real-time task dragging and updating via WebSockets (Socket.io)",
        "AI Agent side-panel for generating sub-tasks and summarizing cards",
        "Fully dynamic charts using Recharts for sprint velocity metrics",
        "Comprehensive user permissions, workspace management, and team invites"
      ],
      imageUrl: "/projects/apextask.jpg"
    },
    {
      title: "SynthCommerce - Immersive 3D E-Commerce",
      description: "A futuristic tech shop with real-time 3D model customization and virtual product try-on.",
      detailedDescription: "SynthCommerce reimagines digital shopping by utilizing WebGL/Three.js to present highly detailed 3D items. Customers can dynamically configure mechanical keyboards, customize PC builds, change color schemes, and interact with goods before checkout.",
      tags: ["React Three Fiber", "Three.js", "Next.js", "Tailwind CSS", "Stripe API", "Redux Toolkit"],
      githubUrl: "https://github.com/naingaunglwin047/synthcommerce",
      liveUrl: "https://synthcommerce.demo.dev",
      features: [
        "Interactive 3D configurator with zoom, rotate, and component customization",
        "Secure Stripe payment gateway integration with webhooks support",
        "Admin panel featuring real-time inventory levels and dynamic order dispatching",
        "Fully responsive frame and glassmorphism interface with smooth motion"
      ],
      imageUrl: "/projects/synthcommerce.jpg"
    },
    {
      title: "ChatStream - End-to-End Encrypted Messenger",
      description: "Real-time communication app utilizing AES-GCM encryption and WebRTC for direct audio calls.",
      detailedDescription: "ChatStream prioritizes data security and speed. By utilizing the Web Crypto API, all direct messages are encrypted on the client side before hitting the server. It also supports WebRTC peer-to-peer connections for video/audio streams.",
      tags: ["React", "Node.js", "Socket.io", "WebRTC", "Web Crypto API", "Tailwind CSS"],
      githubUrl: "https://github.com/naingaunglwin047/chatstream",
      liveUrl: "https://chatstream.demo.dev",
      features: [
        "Client-side End-to-End Encryption (E2EE) with zero plaintext storage on servers",
        "Low-latency audio/video calls via peer-to-peer WebRTC connections",
        "Typing indicators, message read receipts, and online status logs",
        "Persistent database storage with PostgreSQL and file attachments via AWS S3"
      ],
      imageUrl: "/projects/chatstream.jpg"
    }
  ],
  experiences: [
    {
      company: "Novus Software Systems",
      role: "Senior Full-Stack Engineer",
      duration: "2024 - Present",
      description: "Leading a core development team to engineer a scalable microservices architecture and rebuild the company's enterprise portal.",
      bulletPoints: [
        "Architected Next.js App Router migration, improving First Contentful Paint (FCP) by 40% and SEO ranking.",
        "Implemented Go (Golang) microservices for data ingestion pipelines, reducing API response times by 150ms.",
        "Designed and published shared internal UI library based on Tailwind CSS and Radix UI components.",
        "Mentored junior developers on TypeScript type safety patterns and test-driven development."
      ]
    },
    {
      company: "Vortex Digital Agency",
      role: "Full-Stack Developer",
      duration: "2022 - 2024",
      description: "Built and deployed custom e-commerce experiences and high-traffic marketing landing pages for global brands.",
      bulletPoints: [
        "Developed 15+ websites utilizing React, Tailwind CSS, Framer Motion, and headless CMS integrations.",
        "Constructed a high-concurrency Node.js scheduler managing daily syncing of 500,000+ inventory items.",
        "Optimized database performance by redesigning schema indexes, saving $5,000+ monthly in AWS RDS fees.",
        "Configured robust CI/CD deployment pipelines on AWS using Docker, GitHub Actions, and Elastic Beanstalk."
      ]
    }
  ]
};
