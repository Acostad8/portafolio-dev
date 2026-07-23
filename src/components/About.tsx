"use client"

import { motion } from "framer-motion"
import { Code2, Server, Palette, Zap } from "lucide-react"

const skills = [
  {
    icon: Code2,
    title: "Frontend",
    description: "React, Next.js, TypeScript, Tailwind CSS, Framer Motion",
    level: 92,
    color: "from-primary to-indigo-400",
  },
  {
    icon: Server,
    title: "Backend",
    description: "Supabase, FastAPI, PostgreSQL, REST APIs, Serverless",
    level: 85,
    color: "from-accent to-cyan-400",
  },
  {
    icon: Palette,
    title: "Diseño",
    description: "UI/UX, shadcn/ui, sistemas de diseño, responsive design",
    level: 80,
    color: "from-purple-500 to-pink-400",
  },
  {
    icon: Zap,
    title: "Arquitectura",
    description: "Zero-Knowledge, multi-tenancy, PWA, Electron apps",
    level: 78,
    color: "from-amber-500 to-orange-400",
  },
]

function SkillBar({ level, color }: { level: number; color: string }) {
  return (
    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-lighter/50">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
      />
    </div>
  )
}

export default function About() {
  return (
    <section id="sobre-mi" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
              Sobre mí
            </span>
            <h2 className="text-3xl font-bold md:text-4xl">
              Transformando ideas en{" "}
              <span className="gradient-text">código</span>
            </h2>
            <p className="mt-6 text-text-muted leading-relaxed">
              Soy un desarrollador full-stack apasionado por crear aplicaciones
              web modernas, seguras y con experiencias de usuario excepcionales.
              Me especializo en el ecosistema de Next.js y React, construyendo
              desde SaaS multi-tenant hasta herramientas de productividad.
            </p>
            <p className="mt-4 text-text-muted leading-relaxed">
              Mi filosofía: código limpio, arquitecturas escalables y diseño
              cuidado. Cada proyecto es una oportunidad para aprender algo nuevo
              y superar los límites de lo posible.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {skills.map((skill) => {
              const Icon = skill.icon
              return (
                <div
                  key={skill.title}
                  className="glass-card rounded-2xl p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-text">{skill.title}</h3>
                    <span className="text-xs text-text-muted">{skill.level}%</span>
                  </div>
                  <p className="mt-1 text-sm text-text-muted">
                    {skill.description}
                  </p>
                  <SkillBar level={skill.level} color={skill.color} />
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
