import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/motion'

const LINES = [
  { t: '$ initializing_vivek_environment...', ok: 'done' },
  { t: '$ loading_cloud_infrastructure...', ok: 'done' },
  { t: '$ connecting_ci_cd_pipeline...', ok: 'done' },
  { t: '$ system_status:', ok: 'READY' },
]

export default function Boot({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState<{ text: string; ok?: string }[]>([])
  const finished = useRef(false)

  const finish = () => {
    if (finished.current) return
    finished.current = true
    gsap.to(root.current, {
      scale: 1.6, opacity: 0, filter: 'blur(8px)', duration: 0.7, ease: 'power3.in', onComplete: onDone,
    })
  }

  useEffect(() => {
    let cancelled = false
    const timers: number[] = []
    const wait = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)))
    ;(async () => {
      for (let i = 0; i < LINES.length; i++) {
        const full = LINES[i].t
        for (let c = 1; c <= full.length; c += 2) {
          if (cancelled) return
          setShown((s) => [...s.slice(0, i), { text: full.slice(0, c) }])
          await wait(12)
        }
        setShown((s) => [...s.slice(0, i), { text: full, ok: LINES[i].ok }])
        await wait(i === LINES.length - 1 ? 380 : 120)
      }
      if (!cancelled) finish()
    })()
    const skip = (e: KeyboardEvent) => (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') && finish()
    window.addEventListener('keydown', skip)
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', skip)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] grid place-items-center bg-ink"
      role="status"
      aria-label="Loading portfolio"
      onClick={finish}
    >
      <div className="w-[min(92vw,560px)] font-mono text-[13px] sm:text-sm">
        <div className="mb-4 flex items-center gap-2 text-mute">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-warn/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-ok/80" />
          <span className="ml-3 text-xs tracking-widest">vivek@build-env: ~</span>
        </div>
        {shown.map((l, i) => (
          <div key={i} className={`flex justify-between gap-4 leading-7 ${!l.ok ? 'caret' : ''}`}>
            <span className="text-slate-200">{l.text}</span>
            {l.ok && <span className={l.ok === 'READY' ? 'font-medium text-ok' : 'text-cyan/70'}>{l.ok === 'READY' ? '● READY' : '✓'}</span>}
          </div>
        ))}
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); finish() }}
        className="absolute bottom-8 right-8 font-mono text-xs tracking-widest text-mute hover:text-white"
      >
        SKIP ↵
      </button>
    </div>
  )
}
