'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MENU } from '@/data/menu'

export default function SearchBar({ onSelectItem }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const allItems = MENU.flatMap(sec => [
    { ...sec.hero, category: sec.label, isHero: true },
    ...sec.items.map(i => ({ ...i, category: sec.label })),
  ])

  const results = query.length > 1
    ? allItems.filter(i =>
        i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  function handleSelect(item) {
    onSelectItem(item)
    setQuery('')
    setOpen(false)
  }

  return (
    <div className="relative">
      {/* Input */}
      <div className="flex items-center gap-3 bg-warm rounded-xl px-4 py-2.5 border border-line">
        <svg className="w-4 h-4 stroke-muted fill-none shrink-0" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Buscar plato o ingrediente…"
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          className="flex-1 bg-transparent text-[13px] text-ink placeholder-muted outline-none min-w-0"
        />
        {query && (
          <button onClick={() => { setQuery(''); setOpen(false) }} className="text-muted hover:text-ink">
            <svg className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Dropdown results */}
      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: .18 }}
            className="absolute left-0 right-0 top-full mt-2 bg-paper border border-line rounded-xl shadow-lg z-50 overflow-hidden"
          >
            {results.map((item, i) => (
              <button
                key={i}
                onClick={() => handleSelect(item)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-bg transition-colors border-b border-line last:border-none text-left"
              >
                <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover shrink-0 bg-warm" />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-ink truncate">{item.name}</p>
                  <p className="text-[11px] text-muted">{item.category} · {item.price}</p>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* No results */}
      <AnimatePresence>
        {open && query.length > 1 && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute left-0 right-0 top-full mt-2 bg-paper border border-line rounded-xl shadow-lg z-50 px-4 py-5 text-center"
          >
            <p className="text-[13px] text-muted">Sin resultados para «{query}»</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
