'use client'
import { motion, AnimatePresence } from 'framer-motion'

export default function CartBar({ count }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="fixed bottom-0 left-0 right-0 z-40 flex justify-center px-5 pb-6"
        >
          <div className="w-full max-w-lg bg-paper border border-line shadow-xl rounded-2xl px-4 py-3 flex items-center gap-4">
            {/* Icon */}
            <div className="w-11 h-11 bg-gold-lt rounded-xl flex items-center justify-center relative shrink-0">
              <svg className="w-5 h-5 stroke-gold fill-none" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent rounded-full text-white text-[10px] font-semibold flex items-center justify-center border-2 border-paper">
                {count}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1">
              <p className="text-[10px] tracking-widest uppercase text-muted">Tu pedido</p>
              <p className="text-[13px] font-medium text-ink">
                {count} {count === 1 ? 'item seleccionado' : 'items seleccionados'}
              </p>
            </div>

            {/* CTA */}
            <button className="text-[11px] font-medium tracking-widest uppercase text-ink border border-ink px-4 py-2.5 rounded-full hover:bg-ink hover:text-white transition-colors shrink-0">
              Ver →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
