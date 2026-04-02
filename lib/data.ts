// ─── Interfaces ──────────────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string
  role: string
  tagline: string
  bio: string
  location: string
  availableRemote: boolean
  email: string
  github: string
  linkedin: string
}

export interface ExperienceEntry {
  company: string
  location: string
  remote: boolean
  role: string
  period: string
  startDate: string
  endDate: string
  bullets: string[]
}

export interface Project {
  name: string
  description: string
  technologies: string[]
  githubUrl?: string
  demoUrl?: string
  demoCredentials?: {
    user: string
    password: string
  }
}

export interface SkillCategory {
  title: string
  skills: string[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const personalInfo: PersonalInfo = {
  name: "Oscar Gabriel Uribe Durán",
  role: "Full Stack Developer",
  tagline: "Transformando requisitos complejos en soluciones técnicas innovadoras",
  bio: "Desarrollador Web Full Stack con 3 años de experiencia en el diseño, desarrollo e implementación de aplicaciones web escalables. He trabajado en sistemas ERP, gestión logística, integración de APIs y desarrollo de interfaces responsivas. Autodidacta comprometido con el aprendizaje continuo.",
  location: "Jalisco, México",
  availableRemote: true,
  email: "oscarprogweb@gmail.com",
  github: "https://github.com/OscarGUD",
  linkedin: "https://linkedin.com/in/oscar-gabriel-uribe-duran-0a375824a",
}

export const experienceItems: ExperienceEntry[] = [
  {
    company: "CargoBici",
    location: "Barcelona, España",
    remote: true,
    role: "Full Stack Developer",
    period: "Dic 2022 – Dic 2025",
    startDate: "2022-12",
    endDate: "2025-12",
    bullets: [
      "Desarrollo de sistema ERP web para gestión empresarial integral",
      "Implementación de módulo de logística con mapas interactivos para seguimiento en tiempo real",
      "Stack tecnológico: Quasar Framework, Express.js y Firebase como backend principal",
      "Integración de Google Cloud APIs para funcionalidades avanzadas de geolocalización",
      "Gestión de datos con Firestore y almacenamiento de archivos con Cloud Storage",
    ],
  },
]

export const projectItems: Project[] = [
  {
    name: "ERP CargoBici",
    description:
      "Sistema de gestión empresarial integral con módulos de logística, facturación e inventario. Incluye seguimiento de rutas en tiempo real con mapas interactivos.",
    technologies: [
      "Quasar",
      "Vue.js",
      "Express.js",
      "Firebase",
      "Firestore",
      "Google Maps API",
      "Cloud Storage",
    ],
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    name: "UpTask — Frontend",
    description:
      "SPA de gestión de proyectos y tareas con tablero drag & drop, flujo de 5 estados, autenticación JWT y colaboración en equipo con control de roles.",
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "React Router 6",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "dnd-kit",
      "Axios",
    ],
    githubUrl: "https://github.com/OscarGUD/UpTask-Frontend",
    demoUrl: "https://up-task-frontend-psi-rosy.vercel.app/auth/login",
    demoCredentials: {
      user: "test@test.com",
      password: "Test1234",
    },
  },
  {
    name: "UpTask — Backend",
    description:
      "REST API para gestión de proyectos y tareas con autenticación por email, confirmación de cuenta, recuperación de contraseña y permisos por rol (Manager / Member).",
    technologies: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Nodemailer",
      "bcrypt",
      "REST API",
    ],
    githubUrl: "https://github.com/OscarGUD/Uptask-Backend",
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Vue.js",
      "Quasar",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "SASS",
      "Tailwind CSS",
      "Next.js",
    ],
  },
  {
    title: "Backend & DB",
    skills: [
      "Node.js",
      "Express.js",
      "PHP",
      "Firebase",
      "MySQL",
      "MongoDB",
      "Prisma ORM",
      "RESTful APIs",
    ],
  },
  {
    title: "Cloud & Tools",
    skills: [
      "Git",
      "GitHub",
      "Google Cloud Platform",
      "Google Maps API",
      "Postman",
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      "Autodidacta",
      "Trabajo remoto",
      "Resolución de problemas",
      "Adaptabilidad",
    ],
  },
]
