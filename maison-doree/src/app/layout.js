import './globals.css'

export const metadata = {
  title: 'Maison Dorée — Cuisine Française · Palermo',
  description: 'Carta digital de Maison Dorée. Cocina francesa de autor en el corazón de Palermo, Buenos Aires.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-bg font-sans text-ink">{children}</body>
    </html>
  )
}
