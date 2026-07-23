"use client"

import { Github, Linkedin, Mail, Heart } from "lucide-react"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <a href="#inicio" className="text-lg font-bold gradient-text">
            Portafolio
          </a>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Acostad8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted transition-colors hover:text-text"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/Acostad8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted transition-colors hover:text-text"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:jdacostas@ufspo.edu.co"
              className="text-text-muted transition-colors hover:text-text"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <p className="flex items-center gap-1 text-sm text-text-muted">
            &copy; {year} — Hecho con
            <Heart size={14} className="text-red-400" />
            usando Next.js, TypeScript y Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
