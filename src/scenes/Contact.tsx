import { useLayoutEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { ScrollTrigger, prefersReducedMotion } from '../lib/motion'

const STEPS = ['resolve recruiter.request', 'build conversation', 'validate fit', 'deploy → next team']

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [n, setN] = useState(prefersReducedMotion() ? STEPS.length : 0)
  const [copied, setCopied] = useState(false)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    let timer = 0
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        let i = 0
        timer = window.setInterval(() => { i++; setN(i); if (i >= STEPS.length) clearInterval(timer) }, 420)
      },
    })
    return () => { st.kill(); clearInterval(timer) }
  }, [])

  const deployed = n >= STEPS.length
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* clipboard unavailable */ }
  }

  return (
    <section id="contact" ref={ref} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(52,211,153,.14),transparent_60%)]" style={{ opacity: deployed ? 1 : 0, transition: 'opacity 1.2s' }} />
      <div className="relative mx-auto w-full max-w-[1100px] px-5 text-center sm:px-8">
        <p className="eyebrow mb-8">09 · Connect</p>

        <div className="glass mx-auto mb-12 max-w-md rounded-xl p-4 text-left font-mono text-[12px]" aria-live="polite">
          {STEPS.map((s, i) => (
            <div key={s} className={`flex justify-between transition-opacity duration-300 ${i < n ? 'opacity-100' : 'opacity-20'}`}>
              <span className="text-slate-300">$ {s}</span>
              <span className={i < n ? 'text-ok' : 'text-mute'}>{i < n ? '✓' : '…'}</span>
            </div>
          ))}
          <div className={`mt-2 border-t border-line pt-2 ${deployed ? 'text-ok' : 'text-warn'}`}>
            {deployed ? '● deployment successful: awaiting next build' : '● deploying…'}
          </div>
        </div>

        <h2 className="h-display text-[clamp(3rem,11vw,9rem)]">
          <span className="block">READY FOR</span>
          <span className="block bg-gradient-to-r from-cyan via-sky-300 to-ok bg-clip-text text-transparent">THE NEXT BUILD.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg text-mute">
          Open to DevOps, cloud, release engineering and full-stack roles. Let’s talk about what you’re shipping next.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-cyan">
            {profile.email}
          </a>
          <button onClick={copy} className="rounded-full border border-white/20 px-5 py-3.5 font-mono text-xs text-slate-300 transition hover:border-white/50" aria-label="Copy email address">
            {copied ? 'COPIED ✓' : 'COPY'}
          </button>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {[
            { l: 'LinkedIn', h: profile.linkedin },
            { l: 'GitHub', h: profile.github },
          ].map((x) => (
            <a key={x.l} href={x.h} target="_blank" rel="noopener noreferrer" className="glass rounded-full px-6 py-3 text-sm text-white transition hover:border-cyan/50">
              {x.l} ↗
            </a>
          ))}
          <a href={profile.resume} download className="glass rounded-full px-6 py-3 text-sm text-white transition hover:border-cyan/50">Resume ↓</a>
        </div>
      </div>

      <footer className="relative mx-auto mt-24 flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 font-mono text-[11px] text-mute sm:px-8">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
        <span className="flex items-center gap-2"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ok" /> all systems operational</span>
      </footer>
    </section>
  )
}
