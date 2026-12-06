import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/**
 * Wraps a scene. On entry its content pushes forward out of depth (scale + blur),
 * which reads as the camera arriving in a new environment. Children marked
 * [data-reveal] stagger in.
 */
export function Scene({ id, children, className = '', depth = true }: { id: string; children: ReactNode; className?: string; depth?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      if (depth) {
        gsap.fromTo('[data-depth]', { scale: 0.9, opacity: 0.2, filter: 'blur(6px)' }, {
          scale: 1, opacity: 1, filter: 'blur(0px)', ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 95%', end: 'top 35%', scrub: 0.6 },
        })
      }
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 36, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [depth])
  return (
    <section id={id} ref={ref} className={`relative scroll-mt-0 ${className}`}>
      {children}
    </section>
  )
}

export function SceneHead({ index, eyebrow, title, intro, align = 'left' }: { index: string; eyebrow: string; title: ReactNode; intro?: ReactNode; align?: 'left' | 'center' }) {
  return (
    <header className={`mb-12 max-w-3xl sm:mb-16 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p data-reveal className="eyebrow mb-5 flex items-center gap-3" style={align === 'center' ? { justifyContent: 'center' } : undefined}>
        <span className="text-white/40">{index}</span>
        <span className="h-px w-8 bg-cyan/50" />
        {eyebrow}
      </p>
      <h2 data-reveal className="h-display text-[clamp(2.4rem,6vw,5rem)]">{title}</h2>
      {intro && <p data-reveal className="mt-6 text-lg leading-relaxed text-mute">{intro}</p>}
    </header>
  )
}
