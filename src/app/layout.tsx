import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Portafolio | Desarrollador Full-Stack",
  description:
    "Portafolio de proyectos de desarrollo web. Especializado en Next.js, React, TypeScript y Supabase.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  )
}
