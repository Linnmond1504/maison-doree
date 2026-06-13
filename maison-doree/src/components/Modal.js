'use client'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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

export default function Modal({ item, category, onClose, onAdd }) {
  useEffect(() => {
    if (!item) return
    const fn = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 backdrop-blur-sm"
          onClick={e => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="bg-paper w-full max-w-lg rounded-t-3xl overflow-hidden"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-9 h-1 bg-line rounded-full" />
            </div>

            {/* Image */}
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-warm">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              <button
                onClick={onClose}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-ink/60 backdrop-blur-sm flex items-center justify-center text-white text-xl leading-none"
              >
                ×
              </button>
              {item.tag && (
                <span className="absolute top-3 left-3 text-[9px] font-semibold tracking-widest uppercase bg-gold text-ink px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              )}
            </div>

            {/* Body */}
            <div className="px-6 pt-5 pb-8">
              {category && (
                <p className="text-[10px] tracking-[.2em] uppercase text-muted mb-1.5">{category}</p>
              )}
              <h2 className="font-serif text-2xl text-ink mb-2 leading-tight">{item.name}</h2>
              <p className="text-[13px] text-muted leading-relaxed mb-5">{item.description}</p>

              {item.tags?.length > 0 && (
                <div className="flex gap-2 flex-wrap mb-5">
                  {item.tags.map(t => (
                    <span key={t} className={`text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full ${TAG_STYLES[t] || 'bg-warm text-muted'}`}>
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl text-ink">{item.price}</span>
                <button
                  onClick={() => { onAdd(item.name); onClose() }}
                  className="text-[12px] font-medium tracking-widest uppercase px-6 py-3.5 bg-ink text-white rounded-full hover:bg-ink/80 transition-colors"
                >
                  Agregar al pedido
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
