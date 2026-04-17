/**
 * CONTENT LAYER — src/data/content.js
 * =====================================
 * This is the ONLY file you need to edit for content updates.
 * 
 * HOW TO ADD A PROJECT:
 * Copy an existing object in the `projects` array and fill in:
 *   name, description, tags[], category, github, demo (or null), status
 *
 * HOW TO ADD A SKILL:
 * Add a string to the relevant array inside the `skills` object.
 *
 * HOW TO UPDATE CONTACT INFO:
 * Edit the `contact` object — all links auto-update across the site.
 *
 * AFTER ANY CHANGE: Update /docs/CHANGELOG.md with what you changed.
 */

export const personal = {
  name: "Saksham Mittal",
  tagline: "Turning raw intelligence into production-grade AI.",
  roles: [
    "AI/ML Engineer",
    "LLM Systems Builder",
    "Open Source Contributor",
    "AI Product Thinker",
  ],
  bio: [
    "I'm an AI/ML Engineer passionate about building intelligent systems that go beyond prototypes — from robust LLM pipelines to scalable ML services, I engineer solutions that work at scale and ship to production.",
    "Currently exploring agentic AI architectures, fine-tuning foundation models, and building RAG-powered applications. I believe the next decade of AI will be defined by systems that reason, adapt, and deliver real-world impact.",
  ],
  interests: ["#LLMs", "#RAG", "#MLOps", "#OpenSource", "#SideProjects", "#AIAgents"],
  stats: {
    projectsBuilt: "10+",
    githubRepos: "25+",
    openToWork: true,
  },
  avatarUrl: "/src/assets/avatar.jpg",
  resumeUrl: "/resume.pdf",
}

export const socials = {
  github: "https://github.com/sakshammittalai",
  linkedin: "https://linkedin.com/in/sakshammittalai",
  twitter: "https://x.com/sakshammittalai",
}

export const contact = {
  email: "mittalsaksham4545@gmail.com",
  phone: "+91 7070703780",
  github: "github.com/sakshammittalai",
  linkedin: "linkedin.com/in/sakshammittalai",
  twitter: "x.com/sakshammittalai",
}

export const projects = [
  {
    name: "🔴 Your Project Name",
    description: "🔴 One or two sentences about what it does and why it's useful.",
    tags: ["Python", "LangChain", "FastAPI"],
    category: "AI/ML",
    github: "https://github.com/sakshammittalai/project1",
    demo: "https://live-url.com",
    status: "Live",
  },
  {
    name: "🔴 Your Project Name 2",
    description: "🔴 Description here.",
    tags: ["React", "OpenAI API", "Supabase"],
    category: "Web",
    github: "https://github.com/sakshammittalai/project2",
    demo: null,
    status: "Open Source",
  },
  {
    name: "🔴 Your Project Name 3",
    description: "🔴 Description here.",
    tags: ["PyTorch", "HuggingFace", "Docker"],
    category: "AI/ML",
    github: "https://github.com/sakshammittalai/project3",
    demo: null,
    status: "WIP",
  },
  {
    name: "🔴 Your Project Name 4",
    description: "🔴 Description here.",
    tags: ["Python", "Streamlit", "LangGraph"],
    category: "Tools",
    github: "https://github.com/sakshammittalai/project4",
    demo: "https://tool-demo.com",
    status: "Live",
  },
]

export const skills = {
  "Languages": ["Python", "JavaScript", "TypeScript", "Bash", "SQL"],
  "Frameworks": ["FastAPI", "React", "LangChain", "PyTorch", "HuggingFace Transformers"],
  "AI / ML": ["RAG Systems", "Fine-Tuning", "Embeddings", "Prompt Engineering", "Vector DBs", "MLOps"],
  "Tools & DevOps": ["Docker", "Git", "Linux", "AWS", "GCP", "Vercel", "Supabase", "PostgreSQL"],
}

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]
