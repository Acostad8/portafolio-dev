"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, ChevronRight, X, Layers, ArrowUpRight, Globe } from "lucide-react"
import { projects, categories } from "@/data/projects"
import type { Project } from "@/data/projects"

function ProjectPreview({ liveUrl, image, gradient, title }: { liveUrl?: string; image: string; gradient: string; title: string }) {
  const src = liveUrl
    ? `/api/screenshot?url=${encodeURIComponent(liveUrl)}`
    : image

  return (
    <img
      src={src}
      alt={title}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      onError={(e) => {
        const target = e.currentTarget
        target.style.display = "none"
        const parent = target.parentElement
        if (parent) {
          const fallback = document.createElement("div")
          fallback.className = `flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`
          fallback.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: rgba(255,255,255,0.4)"><path d="M10.83 5.17l2.34 2.34m-2.34-2.34A2 2 0 0 1 13.5 4h4a2 2 0 0 1 2 2v4a2 2 0 0 1-.83 1.67M10.83 5.17L21 21"/><path d="M10 14l2-2 2 2-2 2-2-2z"/><path d="M14 10l.01-.01M3 3l18 18"/></svg>`
          parent.appendChild(fallback)
        }
      }}
    />
  )
}

function ProjectCard({ project, index, onSelect }: { project: Project; index: number; onSelect: (p: Project) => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => onSelect(project)}
      className="glass-card group cursor-pointer overflow-hidden rounded-2xl"
    >
      <div className="relative h-48 overflow-hidden">
        <ProjectPreview liveUrl={project.liveUrl} image={project.image} gradient={project.gradient} title={project.title} />
        {project.liveUrl ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 bg-black/0 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:bg-black/50 group-hover:opacity-100">
            <Globe size={16} />
            Ver sitio
          </div>
        ) : (
          <div className="absolute bottom-3 left-3 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-400 backdrop-blur-sm">
            En producción
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
            {project.category}
          </span>
          {!project.liveUrl && (
            <span className="inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
              En producción
            </span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-semibold text-text">{project.title}</h3>
        <p className="mt-2 text-sm text-text-muted line-clamp-2">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-surface-lighter/50 px-2 py-1 text-xs text-text-muted"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md bg-surface-lighter/50 px-2 py-1 text-xs text-text-muted">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-1 text-sm text-primary">
          <span>Ver detalles</span>
          <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </motion.article>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 py-8 backdrop-blur-sm md:items-center md:py-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="glass w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
      >
        <div className="relative rounded-t-2xl">
          <div className="h-48 overflow-hidden md:h-56">
            <ProjectPreview liveUrl={project.liveUrl} image={project.image} gradient={project.gradient} title={project.title} />
          </div>
          <button
            onClick={onClose}
            className="absolute right-3 top-3 z-10 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
              {project.category}
            </span>
            {!project.liveUrl && (
              <span className="inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                En producción
              </span>
            )}
          </div>

          <h2 className="mt-3 text-2xl font-bold text-text">{project.title}</h2>
          <p className="mt-3 text-text-muted leading-relaxed">{project.longDescription}</p>

          <div className="mt-6">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">Tecnologías</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-surface-lighter/50 px-3 py-1.5 text-sm text-text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-muted">
              Características
            </h4>
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-text-muted">
                  <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-surface-lighter px-5 py-2.5 text-sm text-text transition-colors hover:bg-surface-lighter/80"
              >
                <Github size={16} />
                Código fuente
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm text-white transition-colors hover:bg-primary-dark"
              >
                <ExternalLink size={16} />
                Demo en vivo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Todos")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filtered =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="proyectos" className="section-padding relative">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
            Proyectos
          </span>
          <h2 className="text-3xl font-bold md:text-4xl">
            Trabajos que <span className="gradient-text">hablan</span> por sí
            solos
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-muted">
            Cada proyecto es una pieza única. Explora mi trabajo y descubre cómo
            resuelvo problemas reales.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "glass text-text-muted hover:text-text"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
