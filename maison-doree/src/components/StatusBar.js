'use client'
import { useStatus } from '@/lib/useStatus'

export default function StatusBar() {
  const s = useStatus()
  if (!s) return <div className="bg-ink h-10" />

  return (
    <div className="bg-ink px-5 py-2.5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.isOpen ? 'bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,.2)] animate-pulse' : 'bg-white/20'}`} />
        <span className="text-[11px] tracking-wide text-white/50 uppercase">
          {s.isOpen
            ? <><strong className="text-white/80 font-medium">Abierto ahora</strong> · Cierra a las {s.closeAt}</>
            : <><strong className="text-white/80 font-medium">Cerrado</strong>{s.nextOpen ? ` · Abre ${s.nextOpen}` : ''}</>
          }
        </span>
      </div>
      <span className="text-[10px] text-white/25 tracking-widest uppercase">{s.day}</span>
    </div>
  )
}
