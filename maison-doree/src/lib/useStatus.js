'use client'
import { useState, useEffect } from 'react'
import { HOURS, DAYS_ES } from '@/data/menu'

function fmtHour(h) {
  if (h >= 24) return `0${h - 24}:00hs`
  if (h % 1 === 0.5) return `${Math.floor(h)}:30hs`
  return `${h}:00hs`
}

export function useStatus() {
  const [status, setStatus] = useState(null)

  useEffect(() => {
    function compute() {
      const now = new Date()
      const d = now.getDay()
      const h = now.getHours() + now.getMinutes() / 60
      const slots = HOURS[d] || []
      let isOpen = false, closeAt = null

      for (const [a, b] of slots) {
        if (h >= a && h < b) { isOpen = true; closeAt = b; break }
      }

      let nextOpen = null
      if (!isOpen) {
        for (const [a] of slots) {
          if (h < a) { nextOpen = `hoy a las ${fmtHour(a)}`; break }
        }
        if (!nextOpen) {
          for (let i = 1; i <= 7; i++) {
            const nd = (d + i) % 7
            if (HOURS[nd]?.length) {
              const label = i === 1 ? 'mañana' : DAYS_ES[(d + i) % 7].toLowerCase()
              nextOpen = `${label} a las ${fmtHour(HOURS[nd][0][0])}`
              break
            }
          }
        }
      }

      setStatus({
        isOpen,
        closeAt: closeAt ? fmtHour(closeAt) : null,
        nextOpen,
        day: DAYS_ES[d],
        slots,
      })
    }
    compute()
    const id = setInterval(compute, 60_000)
    return () => clearInterval(id)
  }, [])

  return status
}
