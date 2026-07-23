"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

const roles = [
  "Desarrollador Full-Stack",
  "Arquitecto de Software",
  "Ingeniero Frontend",
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((i) => i + 1), 80)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((i) => i - 1), 40)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, roleIndex])

  return (
    <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-1/4 top-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
            {roles[roleIndex].slice(0, charIndex)}
            <span className="animate-pulse">|</span>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Construyendo{" "}
          <span className="gradient-text">experiencias digitales</span> que
          importan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mb-8 max-w-2xl text-lg text-text-muted"
        >
          Especializado en Next.js, React, TypeScript y arquitecturas modernas.
          Transformo ideas en productos funcionales con diseños cuidados y
          código limpio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#proyectos"
            className="rounded-full bg-primary px-6 py-3 font-medium text-white transition-all hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/25"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="glass rounded-full px-6 py-3 font-medium text-text transition-all hover:bg-surface-light hover:border-primary/30"
          >
            Contactarme
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex items-center justify-center gap-6"
        >
          <a href="https://github.com/Acostad8" target="_blank" rel="noopener noreferrer" className="text-text-muted transition-colors hover:text-text" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/in/Acostad8" target="_blank" rel="noopener noreferrer" className="text-text-muted transition-colors hover:text-text" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="#" className="text-text-muted transition-colors hover:text-text" aria-label="Email">
            <Mail size={20} />
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#proyectos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 text-text-muted"
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  )
}
