export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  techStack: string[]
  category: string
  image: string
  gradient: string
  features: string[]
  repoUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: "sistema-avicola-mc",
    title: "Sistema Avícola MC",
    description: "Sistema web de gestión para granjas avícolas con control de producción, inventario y personal.",
    longDescription:
      "Sistema integral para la gestión de granjas avícolas. Permite registrar y controlar la producción de huevos, mortalidad, tratamientos, inventario de insumos y personal, con auditoría completa de todas las operaciones. Incluye dashboard con KPIs, gráficas interactivas y reportes exportables a PDF.",
    techStack: ["React 19", "Vite", "TypeScript", "Tailwind CSS", "Supabase", "TanStack Query", "Recharts", "Zod"],
    category: "SaaS",
    image: "/projects/sistema-avicola-mc.jpg",
    gradient: "from-amber-600 to-green-600",
    features: [
      "Dashboard con KPIs y gráficas de producción/mortalidad",
      "Control de galpones y lotes de aves",
      "Registro diario de producción y mortalidad",
      "Gestión de inventario, insumos y tratamientos",
      "Reportes exportables a PDF con jsPDF",
      "Sistema de auditoría completa de operaciones",
    ],
    liveUrl: "https://avicola-mc.vercel.app/",
  },
  {
    id: "vaulthub",
    title: "VaultHub",
    description: "Gestor de contraseñas Zero-Knowledge con arquitectura profesional.",
    longDescription:
      "Inspirado en Bitwarden/1Password, VaultHub es un gestor de contraseñas donde el servidor nunca ve tus datos. La clave maestra nunca abandona el navegador. Almacena contraseñas, notas SSH y más con cifrado de extremo a extremo.",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Web Crypto API", "Supabase", "Zustand", "shadcn/ui"],
    category: "Seguridad",
    image: "/projects/vaulthub.jpg",
    gradient: "from-emerald-600 to-teal-600",
    features: [
      "Cifrado Zero-Knowledge (AES-GCM + PBKDF2)",
      "Key maestra nunca sale del cliente",
      "Organización por bóvedas y carpetas",
      "Generador de contraseñas seguras",
      "Soporte para notas, SSH keys y tarjetas",
    ],
    liveUrl: "https://vault-hub-mu.vercel.app/",
  },
  {
    id: "pensum-tracker",
    title: "Pensum Tracker",
    description: "Visualizador interactivo de avance académico a partir de PDFs oficiales.",
    longDescription:
      "Sistema web que permite a estudiantes universitarios visualizar su avance académico de forma gráfica, calcular semestres restantes, simular escenarios futuros y recibir recomendaciones inteligentes del próximo semestre. Privacidad primero: todo se procesa en memoria.",
    techStack: ["React 19", "Vite", "TypeScript", "FastAPI", "Python", "React Flow", "pdfplumber"],
    category: "Educación",
    image: "/projects/pensum-tracker.jpg",
    gradient: "from-orange-600 to-red-600",
    features: [
      "Procesamiento de PDFs en memoria (privacidad total)",
      "Grafo interactivo del pensum",
      "Simulador de semestres futuros",
      "Recomendaciones inteligentes",
      "Exportación a PDF e imagen",
    ],
    liveUrl: "https://pensum-tracker-gamma.vercel.app/",
  },
  {
    id: "sistema-academico",
    title: "Sistema Académico",
    description: "Sistema de gestión académica con inteligencia artificial integrada.",
    longDescription:
      "Plataforma integral para instituciones educativas que automatiza la gestión de documentos académicos, integra IA de Anthropic para asistencia inteligente, y maneja desde matriculas hasta generación de certificados.",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Anthropic AI", "React PDF"],
    category: "Educación",
    image: "/projects/sistema-academico.jpg",
    gradient: "from-purple-600 to-pink-600",
    features: [
      "IA integrada para asistencia académica",
      "Generación de PDFs y certificados",
      "Códigos QR para verificación de documentos",
      "Integración con Google APIs",
      "Drag & drop con @dnd-kit",
    ],
    liveUrl: "https://acadia-virid.vercel.app/",
  },
  {
    id: "barbersaas",
    title: "BarberSaaS",
    description: "SaaS multi-tenant de gestión integral para barberías con agendamiento, inventario y métricas.",
    longDescription:
      "Plataforma completa para administrar barberías con arquitectura multi-tenant. Incluye sistema de reservas, gestión de inventario, perfil de barberos, historial de clientes y dashboard con métricas en tiempo real.",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "TanStack Query", "Zustand", "shadcn/ui"],
    category: "SaaS",
    image: "/projects/barbersaas.jpg",
    gradient: "from-violet-600 to-indigo-600",
    features: [
      "Multi-tenancy con aislamiento de datos",
      "Agendamiento en tiempo real",
      "Panel de métricas y analytics",
      "Autenticación con Supabase Auth",
      "Página pública del barbero con QR",
    ],
  },
  {
    id: "sonricitas",
    title: "SonriCitas",
    description: "Sistema de gestión y apartado de citas odontológicas.",
    longDescription:
      "Plataforma para clínicas dentales que permite gestionar pacientes, agendar citas, asignar doctores y enviar notificaciones automáticas. Optimiza el flujo de trabajo del consultorio.",
    techStack: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    category: "Salud",
    image: "/projects/sonricitas.jpg",
    gradient: "from-cyan-600 to-blue-600",
    features: [
      "Agendamiento de citas con validación de horarios",
      "Perfiles de pacientes con historial clínico",
      "Notificaciones automáticas",
      "Dashboard con estadísticas",
      "Roles: admin, doctor, recepcionista",
    ],
  },
  {
    id: "termcanvas",
    title: "TermCanvas",
    description: "Lienzo infinito con terminales PTY reales como nodos.",
    longDescription:
      "Un lienzo infinito al estilo Excalidraw donde cada nodo es una terminal real (PowerShell, cmd, bash). Construido con Electron para acceso nativo al sistema. Ideal para desarrolladores que necesitan múltiples terminales organizadas visualmente.",
    techStack: ["Electron 43", "React 19", "TypeScript", "Vite", "xterm.js", "node-pty", "React Flow"],
    category: "Developer Tools",
    image: "/projects/termcanvas.jpg",
    gradient: "from-slate-700 to-slate-900",
    features: [
      "Múltiples terminales PTY en un lienzo infinito",
      "Soporte para PowerShell, CMD, bash y WSL",
      "Nodos redimensionables y conectables",
      "Renderizado WebGL con xterm.js",
      "Tema oscuro y personalizable",
    ],
  },
]

export const categories = ["Todos", "SaaS", "Seguridad", "Salud", "Educación", "Developer Tools"]
