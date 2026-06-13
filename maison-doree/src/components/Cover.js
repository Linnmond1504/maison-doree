'use client'
import { motion } from 'framer-motion'

export default function Cover({ onEnter }) {
  return (
    <div className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-ink">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

      {/* Decorative top */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 pt-10 z-10">
        <div className="h-px flex-1 bg-white/10" />
        <span className="mx-4 text-[10px] tracking-[.28em] uppercase text-white/30">
          Palermo · Buenos Aires · Est. 2008
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-7 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, ease: [.22, 1, .36, 1] }}
        >
          <p className="text-[11px] tracking-[.3em] uppercase text-gold mb-5">
            Cuisine française de autor
          </p>
          <h1 className="font-serif text-[68px] leading-[.92] text-white mb-3 tracking-tight">
            Maison<br /><em className="text-gold">Dorée</em>
          </h1>
          <p className="text-sm text-white/40 tracking-widest uppercase mb-8">
            La maison dorée — casa dorada
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {['Mar–Jue: 12–15 · 20–23hs', 'Vie–Sáb: 12–15 · 20–24hs', 'Dom: cerrado', '11 2222-4444'].map(c => (
              <span key={c} className="text-[10px] tracking-wider text-white/40 border border-white/10 px-3 py-1 rounded-full">
                {c}
              </span>
            ))}
          </div>

          <button
            onClick={onEnter}
            className="w-full flex items-center justify-between bg-gold hover:bg-gold/90 transition-colors rounded-2xl px-5 py-4 group"
          >
            <span className="text-[13px] font-medium text-ink tracking-wide">Ver la carta completa</span>
            <span className="w-9 h-9 bg-ink rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-4 h-4 stroke-white fill-none stroke-2" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}
