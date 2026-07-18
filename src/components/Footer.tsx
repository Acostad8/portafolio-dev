"use client"

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="text-sm text-text-muted">
          &copy; {new Date().getFullYear()} — Construido con Next.js, TypeScript
          y Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
