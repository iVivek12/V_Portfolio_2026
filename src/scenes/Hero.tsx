import { useLayoutEffect, useRef } from 'react'
import { profile } from '../data/content'
import { gsap, prefersReducedMotion, scrollToId } from '../lib/motion'
import Portrait from '../components/Portrait'

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.h-portrait', { scale: 0.7, opacity: 0, filter: 'blur(12px) brightness(0.3)', duration: 1.6 })
        .from('.h-line > span', { yPercent: 110, duration: 1.1, stagger: 0.08 }, 0.25)
        .from('.h-fade', { y: 20, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.6)

      // Scroll: fly through the hero into the environment
      gsap.to('.h-stage', {
        scale: 1.25, opacity: 0, filter: 'blur(6px)', ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [ready])

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <div className="h-stage relative mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="order-2 lg:order-1">
          <p className="h-fade eyebrow mb-6 flex items-center gap-3">
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-ok" />
            system_status: ready
          </p>
          <h1 className="h-display text-[clamp(3.2rem,10vw,8.5rem)]">
            <span className="h-line block overflow-hidden pb-1"><span className="block">{profile.first}</span></span>
            <span className="h-line block overflow-hidden pb-2"><span className="text-gradient block">{profile.last}</span></span>
          </h1>
          <p className="h-fade mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm tracking-wider text-slate-300">
            {profile.disciplines.map((d, i) => (
              <span key={d} className="flex items-center gap-3">
                {i > 0 && <span className="hidden text-cyan/60 sm:inline">|</span>}
                {d}
              </span>
            ))}
          </p>
          <p className="h-fade mt-8 max-w-xl text-xl leading-relaxed text-slate-300 sm:text-2xl">
            “{profile.motto}”
          </p>
          <div className="h-fade mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => scrollToId('about')}
              className="group relative overflow-hidden rounded-full bg-cyan px-6 py-3.5 text-sm font-medium text-ink transition hover:shadow-[0_0_40px_-6px_#22d3ee]"
            >
              Explore My Engineering World <span className="inline-block transition group-hover:translate-y-0.5">↓</span>
            </button>
            <a
              href={profile.resume}
              download
              className="rounded-full border border-white/20 px-6 py-3.5 text-sm text-white transition hover:border-white/60"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="h-portrait relative">
            <Portrait />
            <div className="glass absolute -bottom-2 -left-4 rounded-xl px-4 py-3 font-mono text-[11px] leading-relaxed sm:-left-10">
              <div className="text-mute">role</div>
              <div className="text-white">{profile.role}</div>
            </div>
            <div className="glass absolute -right-2 top-6 rounded-xl px-4 py-3 font-mono text-[11px] sm:-right-8">
              <span className="text-ok">●</span> <span className="text-slate-300">{profile.location.split(',')[0]}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-mute">
        SCROLL TO DEPLOY
      </div>
    </section>
  )
}
