'use client'
import { motion } from 'framer-motion'

export default function HeroCard({ item, onClick, onAdd }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .45, ease: [.22, 1, .36, 1] }}
      className="rounded-2xl overflow-hidden bg-ink cursor-pointer group mb-3 active:scale-[.99] transition-transform"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative w-full h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
        <div className="absolute inset-0 p-5 flex flex-col justify-end">
          {item.tag && (
            <span className="inline-flex items-center gap-1.5 bg-gold text-ink text-[9px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full w-fit mb-2.5">
              <span className="w-1.5 h-1.5 bg-ink rounded-full" />
              {item.tag}
            </span>
          )}
          <h3 className="font-serif text-[22px] text-white leading-tight mb-1">{item.name}</h3>
          <p className="text-[11px] text-white/45 leading-relaxed line-clamp-2">{item.description}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3.5 border-t border-white/5">
        <span className="font-serif text-[22px] text-gold">{item.price}</span>
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] text-white/35 tracking-widest uppercase">Agregar</span>
          <button
            onClick={e => { e.stopPropagation(); onAdd(item.name) }}
            className="w-8 h-8 rounded-full bg-gold flex items-center justify-center hover:bg-gold/80 transition-colors active:scale-90"
          >
            <svg className="w-3.5 h-3.5 stroke-ink fill-none stroke-[2.5]" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
