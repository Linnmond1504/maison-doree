'use client'
import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MENU } from '@/data/menu'
import StatusBar from './StatusBar'
import SearchBar from './SearchBar'
import HeroCard from './HeroCard'
import MenuItem from './MenuItem'
import Modal from './Modal'
import CartBar from './CartBar'

export default function MenuPage() {
  const [curCat, setCurCat] = useState(MENU[0].id)
  const [modal, setModal] = useState(null)
  const [cart, setCart] = useState(0)
  const navRef = useRef(null)

  const section = MENU.find(s => s.id === curCat)

  function addToCart() {
    setCart(c => c + 1)
  }

  function switchCat(id) {
    setCurCat(id)
    // Scroll nav button into view
    const btn = navRef.current?.querySelector(`[data-id="${id}"]`)
    btn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }

  return (
    <div className="min-h-screen bg-bg max-w-lg mx-auto relative">
      {/* Status */}
      <StatusBar />

      {/* Sticky header */}
      <div className="sticky top-0 z-30 bg-paper border-b border-line">
        {/* Search */}
        <div className="px-5 pt-4 pb-3">
          <SearchBar onSelectItem={item => setModal({ item, category: item.category })} />
        </div>

        {/* Category nav */}
        <nav ref={navRef} className="flex gap-0 overflow-x-auto hide-scrollbar px-5 pb-0">
          {MENU.map(sec => (
            <button
              key={sec.id}
              data-id={sec.id}
              onClick={() => switchCat(sec.id)}
              className={`shrink-0 text-[12px] tracking-wider uppercase py-3.5 px-3 border-b-2 transition-all duration-200 whitespace-nowrap font-sans
                ${curCat === sec.id
                  ? 'text-ink border-ink font-medium'
                  : 'text-muted border-transparent hover:text-ink/70'}`}
            >
              {sec.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={curCat}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: .25, ease: [.22, 1, .36, 1] }}
          className="px-5 pt-6 pb-32"
        >
          {/* Section header */}
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-serif text-[28px] text-ink">{section.label}</h2>
            <span className="text-[12px] text-muted">{1 + section.items.length} platos</span>
          </div>

          {/* Hero item */}
          <HeroCard
            item={section.hero}
            onClick={() => setModal({ item: section.hero, category: section.label })}
            onAdd={addToCart}
          />

          {/* Separator */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-line" />
            <span className="text-[10px] tracking-[.2em] uppercase text-muted/60">carta completa</span>
            <div className="flex-1 h-px bg-line" />
          </div>

          {/* Items list */}
          <div>
            {section.items.map((item, i) => (
              <MenuItem
                key={item.name}
                item={item}
                index={i}
                onClick={() => setModal({ item, category: section.label })}
                onAdd={addToCart}
              />
            ))}
          </div>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-line text-center">
            <p className="text-[11px] tracking-widest uppercase text-muted/60 mb-1">
              Maison Dorée · Palermo, Buenos Aires
            </p>
            <p className="text-[10px] text-muted/40 tracking-wide">
              Precios en pesos argentinos · IVA incluido
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Modal */}
      <Modal
        item={modal?.item}
        category={modal?.category}
        onClose={() => setModal(null)}
        onAdd={addToCart}
      />

      {/* Cart */}
      <CartBar count={cart} />
    </div>
  )
}
