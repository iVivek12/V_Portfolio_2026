import { useEffect, useState } from 'react'
import { sections, profile } from '../data/content'
import { scrollToId, ScrollTrigger } from '../lib/motion'

export default function Nav() {
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Active scene = the last section whose top has crossed 55% of the viewport.
    // Reading live rects keeps this correct inside pinned scenes.
    const update = () => {
      const line = window.innerHeight * 0.55
      let idx = 0
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= line) idx = i
      })
      setActive(idx)
    }
    const prog = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => { setProgress(s.progress); update() }, onRefresh: update })
    update()
    return () => prog.kill()
  }, [])

  const go = (id: string) => { setOpen(false); scrollToId(id) }
  const visible = sections.filter((s) => s.id !== 'credentials')

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink via-ink/80 to-transparent">
        <div className="h-[2px] origin-left bg-gradient-to-r from-cyan via-sky to-violet" style={{ transform: `scaleX(${progress})` }} />
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8" aria-label="Primary">
          <button onClick={() => go('home')} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-graphite/80 font-mono text-sm text-cyan transition group-hover:border-cyan/50">
              VP
            </span>
            <span className="hidden font-mono text-[11px] leading-tight tracking-[0.18em] text-mute sm:block">
              ENV<br />
              <span className="text-white">{sections[active].env}</span>
            </span>
          </button>

          <ul className="glass hidden items-center gap-1 rounded-full px-2 py-1.5 lg:flex">
            {visible.map((s) => {
              const isActive = sections[active].id === s.id || (s.id === 'skills' && sections[active].id === 'credentials')
              return (
                <li key={s.id}>
                  <button
                    onClick={() => go(s.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] transition ${isActive ? 'bg-white/10 text-white' : 'text-mute hover:text-white'}`}
                  >
                    {s.label}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              download
              className="hidden rounded-full border border-cyan/40 px-4 py-2 font-mono text-[11px] tracking-widest text-cyan transition hover:bg-cyan hover:text-ink sm:inline-block"
            >
              RESUME ↓
            </a>
            <button
              className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-[1.5px] w-4 bg-white transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[1.5px] w-4 bg-white transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-ink/95 px-8 pt-28 backdrop-blur lg:hidden">
          <ul className="space-y-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <button onClick={() => go(s.id)} className="flex w-full items-baseline gap-4 py-2 text-left">
                  <span className="font-mono text-xs text-cyan/70">{String(i).padStart(2, '0')}</span>
                  <span className="h-display text-3xl">{s.label}</span>
                </button>
              </li>
            ))}
          </ul>
          <a href={profile.resume} download className="mt-8 inline-block rounded-full border border-cyan/40 px-5 py-2.5 font-mono text-xs tracking-widest text-cyan">
            DOWNLOAD RESUME ↓
          </a>
        </div>
      )}

      {/* Side scene indicator */}
      <div className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 min-[1600px]:flex" aria-hidden>
        {sections.map((s, i) => (
          <button key={s.id} tabIndex={-1} onClick={() => go(s.id)} className="group flex items-center justify-end gap-3">
            <span className={`font-mono text-[10px] tracking-widest transition ${i === active ? 'text-white opacity-100' : 'opacity-0 group-hover:opacity-60'}`}>
              {String(i).padStart(2, '0')}
            </span>
            <span className={`block h-[2px] rounded transition-all ${i === active ? 'w-7 bg-cyan' : 'w-3 bg-white/25'}`} />
          </button>
        ))}
      </div>
    </>
  )
}
