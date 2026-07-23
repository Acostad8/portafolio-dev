"use client"

import { motion } from "framer-motion"
import { Mail, Github, Linkedin, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contacto" className="section-padding">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
            Contacto
          </span>
          <h2 className="text-3xl font-bold md:text-4xl">
            ¿Listo para trabajar{" "}
            <span className="gradient-text">juntos</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-muted">
            Estoy abierto a nuevas oportunidades, colaboraciones y proyectos
            interesantes. No dudes en escribirme.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <a
            href="mailto:jdacostas@ufspo.edu.co"
            className="glass-card group flex flex-col items-center rounded-2xl p-8 text-center"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
              <Mail size={24} className="text-primary" />
            </div>
            <h3 className="font-semibold text-text">Email</h3>
            <p className="mt-1 text-sm text-text-muted">jdacostas@ufspo.edu.co</p>
          </a>

          <a
            href="https://github.com/Acostad8"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group flex flex-col items-center rounded-2xl p-8 text-center"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
              <Github size={24} className="text-primary" />
            </div>
            <h3 className="font-semibold text-text">GitHub</h3>
            <p className="mt-1 text-sm text-text-muted">Acostad8</p>
          </a>

          <a
            href="https://linkedin.com/in/Acostad8"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card group col-span-full flex flex-col items-center rounded-2xl p-8 text-center sm:col-span-1"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
              <Linkedin size={24} className="text-primary" />
            </div>
            <h3 className="font-semibold text-text">LinkedIn</h3>
            <p className="mt-1 text-sm text-text-muted">/in/Acostad8</p>
          </a>

          <div className="glass-card col-span-full flex items-center justify-center gap-2 rounded-2xl p-4 text-sm text-text-muted">
            <MapPin size={16} />
            Disponible para trabajo remoto
          </div>
        </motion.div>
      </div>
    </section>
  )
}
