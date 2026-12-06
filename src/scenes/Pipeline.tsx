import { useLayoutEffect, useRef, useState } from 'react'
import { pipelineStages } from '../data/content'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { SceneHead } from '../components/Scene'
import { ArcRail } from '../components/Lightning'

type State = 'idle' | 'running' | 'passed'

/** Scroll-driven CI/CD simulation. Pure visual storytelling: no live data. */
export default function Pipeline() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(-1)
  const [horizontal, setHorizontal] = useState(false)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      setHorizontal(true)
      const el = track.current!
      const dist = () => el.scrollWidth - window.innerWidth + 64
      gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          pin: true,
          start: 'top top',
          end: () => `+=${dist() + window.innerHeight * 0.6}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            const p = s.progress * pipelineStages.length * 1.08 - 0.3
            setStep(Math.min(pipelineStages.length, Math.floor(p)))
          },
        },
      })
      gsap.to('.pk-arc', {
        width: '100%', ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${dist() + window.innerHeight * 0.6}`, scrub: 0.8, invalidateOnRefresh: true },
      })
      gsap.to('.pk-packet', {
        left: '100%', ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${dist() + window.innerHeight * 0.6}`, scrub: 0.8, invalidateOnRefresh: true },
      })
      return () => setHorizontal(false)
    })
    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      if (prefersReducedMotion()) { setStep(pipelineStages.length); return }
      const cards = gsap.utils.toArray<HTMLElement>('.pk-card', section.current)
      cards.forEach((c, i) =>
        gsap.timeline({ scrollTrigger: { trigger: c, start: 'top 75%', onEnter: () => setStep((s) => Math.max(s, i)), onLeave: () => setStep((s) => Math.max(s, i + 1)) } }),
      )
    })
    return () => mm.revert()
  }, [])

  const stateOf = (i: number): State => (i < step ? 'passed' : i === step ? 'running' : 'idle')
  const done = step >= pipelineStages.length

  return (
    <section id="pipeline" ref={section} className={`relative overflow-hidden ${horizontal ? 'h-[100svh] pt-16' : 'py-28'}`}>
      <div className={`flex h-full flex-col ${horizontal ? 'justify-center' : ''}`}>
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SceneHead
              index="02"
              eyebrow="The CI/CD pipeline"
              title={<>Code → <span className="text-gradient">Production</span></>}
              intro="How I work day to day: every change goes through the same automated, validated route to production."
            />
            <div className="mb-16 hidden font-mono text-xs lg:block">
              <div className="glass rounded-xl px-4 py-3">
                <div className="text-mute">pipeline · build #{String(Math.max(step + 1, 1)).padStart(3, '0')}</div>
                <div className={done ? 'text-ok' : step >= 0 ? 'text-warn' : 'text-mute'}>
                  {done ? '● SUCCESS — deployed' : step >= 0 ? `● RUNNING — ${pipelineStages[step].name.toLowerCase()}` : '○ queued'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* rail */}
        {/* Always mounted so GSAP can bind to it; hidden outside the horizontal layout */}
        <div className={horizontal ? '' : 'hidden'}>
          <div className="relative mx-8 mb-8 h-px bg-white/10">
            <div className="pk-arc absolute left-0 top-0 h-px w-0"><ArcRail color={done ? '#34d399' : '#fbbf24'} /></div>
            <div className="pk-packet absolute -top-[5px] left-0 h-[11px] w-10 -translate-x-full rounded-full bg-gradient-to-r from-transparent via-warn to-white shadow-[0_0_18px_#fbbf24]" />
          </div>
        </div>

        <div
          ref={track}
          className={horizontal ? 'flex w-max gap-6 pl-8 pr-[10vw] will-change-transform' : 'mx-auto grid max-w-[1400px] gap-5 px-5 sm:grid-cols-2 sm:px-8'}
        >
          {pipelineStages.map((s, i) => (
            <StageCard key={s.id} index={i} stage={s} state={stateOf(i)} wide={horizontal} />
          ))}
        </div>

        <p className="mx-auto mt-8 w-full max-w-[1400px] px-5 font-mono text-[11px] tracking-wider text-mute/70 sm:px-8">
          ⓘ Simulated pipeline for illustration. Not connected to any real infrastructure.
        </p>
      </div>
    </section>
  )
}

function StageCard({ stage, index, state, wide }: { stage: (typeof pipelineStages)[number]; index: number; state: State; wide: boolean }) {
  const color = state === 'passed' ? '#34d399' : state === 'running' ? '#fbbf24' : 'rgba(148,163,184,.5)'
  return (
    <article
      className={`pk-card glass relative flex flex-col overflow-hidden rounded-2xl p-6 transition-all duration-500 ${wide ? 'h-[min(56vh,440px)] w-[380px] shrink-0' : ''} ${state === 'running' ? 'border-warn/40 shadow-[0_0_60px_-20px_#fbbf24]' : state === 'passed' ? 'border-ok/25' : ''}`}
      data-state={state}
    >
      {state !== 'idle' && <div key={state} className={`card-flash pointer-events-none absolute inset-0 z-10 rounded-2xl ${state === 'passed' ? 'card-flash-ok' : 'card-flash-run'}`} aria-hidden />}
      {state === 'running' && <span className="zap pointer-events-none absolute inset-0 rounded-2xl" aria-hidden />}
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-widest">
        <span className="text-white/40">STAGE {String(index + 1).padStart(2, '0')}</span>
        <span style={{ color }} className="flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${state === 'running' ? 'pulse-dot' : ''}`} style={{ background: color }} />
          {state === 'passed' ? 'PASSED' : state === 'running' ? 'RUNNING' : 'PENDING'}
        </span>
      </div>
      <h3 className="h-display text-3xl">{stage.name}</h3>
      <p className="mt-1 font-mono text-xs text-cyan/80">{stage.tool}</p>
      <div className="relative my-5 min-h-[120px] flex-1 overflow-hidden rounded-xl border border-line bg-ink/70 p-4">
        <StageVisual id={stage.id} state={state} />
      </div>
      <p className="text-sm leading-relaxed text-mute">{stage.desc}</p>
    </article>
  )
}

function StageVisual({ id, state }: { id: string; state: State }) {
  const on = state !== 'idle'
  const mono = 'font-mono text-[11px] leading-5'
  switch (id) {
    case 'code':
      return (
        <pre className={`${mono} text-slate-400`}>
          <span className="text-violet-300">@app</span>.get(<span className="text-ok">"/health"</span>)<br />
          <span className="text-sky-300">async def</span> health():<br />
          {'  '}<span className="text-sky-300">return</span> {'{'}<span className="text-ok">"status"</span>: <span className="text-ok">"ok"</span>{'}'}
          <span className={`mt-2 block transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-warn">+3</span> <span className="text-[#f87171]">-1</span> api/main.py
          </span>
        </pre>
      )
    case 'scm':
      return (
        <svg viewBox="0 0 220 100" className="h-full w-full">
          <line x1="10" y1="70" x2="210" y2="70" stroke="#3b82f6" strokeWidth="2" />
          <path d="M50 70 C70 70 70 30 95 30 L150 30 C175 30 175 70 195 70" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="200" strokeDashoffset={on ? 0 : 200} style={{ transition: 'stroke-dashoffset 1s' }} />
          {[10, 50, 120, 195].map((x, i) => <circle key={i} cx={x} cy={70} r="5" fill="#06080c" stroke="#3b82f6" strokeWidth="2" />)}
          {[95, 150].map((x) => <circle key={x} cx={x} cy={30} r="5" fill="#06080c" stroke="#a78bfa" strokeWidth="2" opacity={on ? 1 : 0.2} />)}
          <text x="10" y="94" fill="#8b95a7" fontSize="9" fontFamily="JetBrains Mono">main</text>
          <text x="100" y="18" fill="#a78bfa" fontSize="9" fontFamily="JetBrains Mono">feature/*</text>
        </svg>
      )
    case 'build': {
      const lines = ['[Pipeline] stage: checkout', '[Pipeline] stage: compile', '[Pipeline] stage: integrate', 'BUILD SUCCESS']
      return (
        <div className={mono}>
          {lines.map((l, i) => (
            <div key={l} className={`transition-all duration-500 ${on ? 'opacity-100' : 'opacity-20'} ${i === 3 ? (state === 'passed' ? 'text-ok' : 'text-warn') : 'text-slate-400'}`} style={{ transitionDelay: `${i * 150}ms` }}>
              {i === 3 && state === 'running' ? 'building…' : l}
            </div>
          ))}
        </div>
      )
    }
    case 'test':
      return (
        <ul className={`${mono} space-y-1`}>
          {['version consistency', 'product compatibility', 'environment readiness', 'release validation'].map((t, i) => (
            <li key={t} className="flex items-center gap-2 text-slate-400">
              <span className={`grid h-4 w-4 place-items-center rounded border text-[9px] transition-all ${on ? 'border-ok bg-ok/15 text-ok' : 'border-white/20 text-transparent'}`} style={{ transitionDelay: `${i * 160}ms` }}>✓</span>
              {t}
            </li>
          ))}
        </ul>
      )
    case 'package':
      return (
        <div className="flex h-full flex-col items-center justify-center gap-1">
          {['app layer', 'deps layer', 'runtime', 'base image'].map((l, i) => (
            <div key={l} className={`rounded border border-cyan/30 bg-cyan/[0.06] text-center font-mono text-[10px] text-cyan/80 transition-all duration-500 ${on ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'}`} style={{ width: `${55 + i * 12}%`, transitionDelay: `${(3 - i) * 120}ms` }}>
              {l}
            </div>
          ))}
        </div>
      )
    case 'deploy':
      return (
        <div className={`${mono} space-y-2`}>
          {['env-a', 'env-b', 'env-c'].map((e, i) => (
            <div key={e} className="flex items-center gap-3 text-slate-400">
              <span className="w-12">{e}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded bg-white/10">
                <span className="block h-full rounded bg-gradient-to-r from-sky to-cyan transition-all duration-1000" style={{ width: state === 'passed' ? '100%' : state === 'running' ? `${70 - i * 25}%` : '0%', transitionDelay: `${i * 200}ms` }} />
              </span>
            </div>
          ))}
        </div>
      )
    case 'prod':
      return (
        <div className="flex h-full flex-col justify-between">
          <svg viewBox="0 0 200 50" className="w-full">
            <polyline points="0,30 40,30 50,10 60,45 70,30 120,30 130,18 140,38 150,30 200,30" fill="none" stroke={on ? '#34d399' : '#334155'} strokeWidth="1.6" className={on ? 'flow' : ''} />
          </svg>
          <div className={`${mono} ${state === 'passed' ? 'text-ok' : 'text-slate-500'}`}>{state === 'passed' ? '● status: stable' : on ? '◌ activating…' : '○ awaiting release'}</div>
        </div>
      )
  }
  return null
}
