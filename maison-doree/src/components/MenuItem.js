'use client'
import { motion } from 'framer-motion'

const TAG_STYLES = {
  'Firma':     'bg-gold-lt text-yellow-800',
  'Novedad':   'bg-emerald-50 text-emerald-800',
  'Clásico':   'bg-gold-lt text-yellow-800',
  'Especial':  'bg-blue-50 text-blue-800',
  'Blanco':    'bg-sky-50 text-sky-800',
  'Tinto':     'bg-red-50 text-red-800',
  'Espumante': 'bg-amber-50 text-amber-800',
  'Dulce':     'bg-pink-50 text-pink-800',
}

export default function MenuItem({ item, index, onClick, onAdd }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .38, delay: index * 0.06, ease: [.22, 1, .36, 1] }}
      className="flex items-center gap-3.5 py-3.5 border-b border-line last:border-none cursor-pointer group"
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div className="w-[76px] h-[76px] rounded-2xl overflow-hidden shrink-0 bg-warm border border-line">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-medium text-ink mb-0.5 truncate">{item.name}</p>
        <p className="text-[11px] text-muted leading-relaxed line-clamp-2">{item.description}</p>
        {item.tags?.length > 0 && (
          <div className="flex gap-1.5 mt-1.5 flex-wrap">
            {item.tags.map(t => (
              <span key={t} className={`text-[9px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full ${TAG_STYLES[t] || 'bg-warm text-muted'}`}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Price + add */}
      <div className="shrink-0 flex flex-col items-end gap-1.5">
        <span className="font-serif text-[19px] text-ink">{item.price}</span>
        <button
          onClick={e => { e.stopPropagation(); onAdd(item.name) }}
          className="w-7 h-7 rounded-full bg-ink flex items-center justify-center hover:bg-ink/80 transition-colors active:scale-90"
        >
          <svg className="w-3 h-3 stroke-white fill-none stroke-[2.5]" viewBox="0 0 24 24">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>
    </motion.div>
  )
}
