import {
  Award,
  BarChart3,
  Brain,
  Code2,
  Database,
  Layers,
  Server,
  Wrench,
} from "lucide-react";

export const personalInfo = {
  name: "Boaz Kipchumba",
  title: "Software Engineer",
  tagline:
    "Software Engineer with 2+ years of experience building scalable backend systems, APIs, distributed applications, and data-driven solutions.",
  email: "boazkipchumba51@gmail.com",
  phone: "+254726474901",
  location: "Kenya",
  experience: "2+ years",
  availability: "Immediately",
  github: "https://github.com/Boazkipchumba4536",
  linkedin: "http://linkedin.com/in/boaz-kipchumba-34402b1bb",
  cvPath: "/cv.pdf",
};

export const aboutContent = {
  paragraphs: [
    "I'm a Software Engineer based in Kenya with over two years of experience designing and shipping production-grade systems. I specialize in backend engineering, RESTful API development, and distributed architectures that scale with real-world demand.",
    "My core stack centers on Java and Spring Boot for robust microservices, complemented by Python for data engineering pipelines using Apache Spark, Spark SQL, and MLlib. I integrate PostgreSQL and MongoDB into cohesive data layers that power reliable, data-driven applications.",
    "I bring a strong problem-solving mindset to every project—from healthcare platforms to automation workflows—focusing on clean code, performance optimization, and systems that deliver measurable impact. I'm passionate about building software that solves meaningful problems for users and businesses alike.",
  ],
  highlights: [
    "Backend & API Development",
    "Distributed Systems",
    "Java & Spring Boot",
    "Python & Data Engineering",
    "System Design",
    "Production-Grade Code",
  ],
};

export const skillCategories = [
  {
    title: "Backend Development",
    icon: Server,
    color: "from-cyan-500 to-blue-600",
    skills: [
      { name: "Java", level: 92 },
      { name: "Spring Boot", level: 90 },
      { name: "REST APIs", level: 88 },
      { name: "Microservices", level: 85 },
    ],
  },
  {
    title: "Full Stack Development",
    icon: Layers,
    color: "from-violet-500 to-purple-600",
    skills: [
      { name: "JavaScript", level: 82 },
      { name: "API Integration", level: 86 },
      { name: "System Design", level: 80 },
    ],
  },
  {
    title: "Data Engineering",
    icon: BarChart3,
    color: "from-emerald-500 to-teal-600",
    skills: [
      { name: "Python", level: 88 },
      { name: "Apache Spark", level: 85 },
      { name: "Spark SQL", level: 84 },
      { name: "MLlib", level: 78 },
      { name: "Pandas", level: 86 },
      { name: "NumPy", level: 82 },
      { name: "Scikit-learn", level: 75 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    color: "from-amber-500 to-orange-600",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 85 },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: Wrench,
    color: "from-rose-500 to-pink-600",
    skills: [
      { name: "Docker", level: 78 },
      { name: "Git & GitHub", level: 92 },
    ],
  },
  {
    title: "Software Engineering",
    icon: Brain,
    color: "from-indigo-500 to-blue-600",
    skills: [
      { name: "System Design", level: 82 },
      { name: "Microservices", level: 85 },
      { name: "API Integration", level: 86 },
    ],
  },
];

export const experiences = [
  {
    role: "Senior Software Engineering Expert",
    company: "Freelance",
    location: "Remote — Greece",
    period: "Jan 2024 – Present",
    type: "Senior Level",
    highlights: [
      "Designed and developed backend systems using Java and Spring Boot",
      "Built scalable RESTful APIs for data-driven applications",
      "Integrated PostgreSQL and MongoDB for scalable storage solutions",
      "Optimized application performance and system reliability",
      "Developed modular, maintainable production-grade codebases",
    ],
  },
  {
    role: "Data & Systems Engineer",
    company: "Freelance",
    location: "Remote — Greece",
    period: "Jan 2024 – Present",
    type: "Mid Level",
    highlights: [
      "Processed and analyzed datasets using Python and Apache Spark",
      "Built scalable data workflows for structured and semi-structured data",
      "Applied Spark SQL and MLlib for distributed computing tasks",
      "Created automation scripts for data processing and transformation",
    ],
  },
];

export const education = {
  institution: "Kisii University",
  degree: "Bachelor's Degree in Software Engineering",
  description:
    "Comprehensive training in software engineering fundamentals, system design, and modern development practices.",
};

export const certifications = [
  {
    title: "Python Programming Certificate",
    year: "2024",
    issuer: "Professional Certification",
    icon: Code2,
  },
  {
    title: "Web Development Award",
    year: "2023",
    issuer: "Academic Excellence",
    icon: Award,
  },
];

export const projects = [
  {
    id: 1,
    title: "Healthcare Management API",
    description:
      "Production-grade REST API for healthcare workflows with role-based access, patient records, and appointment scheduling built on Spring Boot.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "REST APIs"],
    gradient: "from-cyan-600/20 via-blue-600/10 to-transparent",
    accent: "cyan",
    github: "https://github.com",
    demo: "#",
    image: "/projects/healthcare.svg",
  },
  {
    id: 2,
    title: "Distributed Data Processing Pipeline",
    description:
      "Scalable Spark-based pipeline for ingesting, transforming, and analyzing large datasets with automated scheduling and monitoring.",
    tech: ["Python", "Apache Spark", "Spark SQL", "Docker"],
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    accent: "emerald",
    github: "https://github.com",
    demo: "#",
    image: "/projects/data-pipeline.svg",
  },
  {
    id: 3,
    title: "Workflow Automation Platform",
    description:
      "Microservices platform for automating business workflows with event-driven architecture and real-time status tracking.",
    tech: ["Java", "Spring Boot", "MongoDB", "Microservices"],
    gradient: "from-violet-600/20 via-purple-600/10 to-transparent",
    accent: "violet",
    github: "https://github.com",
    demo: "#",
    image: "/projects/automation.svg",
  },
  {
    id: 4,
    title: "AI-Powered Analytics Dashboard",
    description:
      "Interactive dashboard with ML-driven insights, data visualization, and predictive analytics for business intelligence.",
    tech: ["Python", "Scikit-learn", "Pandas", "JavaScript"],
    gradient: "from-amber-600/20 via-orange-600/10 to-transparent",
    accent: "amber",
    github: "https://github.com",
    demo: "#",
    image: "/projects/analytics.svg",
  },
  {
    id: 5,
    title: "Real-Time Monitoring System",
    description:
      "Distributed monitoring solution with live metrics, alerting, and performance dashboards for production infrastructure.",
    tech: ["Java", "Docker", "PostgreSQL", "REST APIs"],
    gradient: "from-rose-600/20 via-pink-600/10 to-transparent",
    accent: "rose",
    github: "https://github.com",
    demo: "#",
    image: "/projects/monitoring.svg",
  },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const allSkills = [
  "Java",
  "Spring Boot",
  "Python",
  "JavaScript",
  "PostgreSQL",
  "MongoDB",
  "Apache Spark",
  "Spark SQL",
  "MLlib",
  "REST APIs",
  "Docker",
  "Git & GitHub",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "System Design",
  "Microservices",
  "API Integration",
];
