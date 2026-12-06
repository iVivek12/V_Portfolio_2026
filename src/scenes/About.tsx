import { useState } from 'react'
import { Scene, SceneHead } from '../components/Scene'
import { highlights, lifecycle, profile } from '../data/content'

/** Engineering world: a workstation hub wired to the five delivery environments. */
export default function About() {
  const [hover, setHover] = useState<string | null>(null)
  const R = 150
  return (
    <Scene id="about" className="py-28 sm:py-40">
      <div data-depth className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SceneHead
          index="01"
          eyebrow="Enter the engineering environment"
          title={<>Code is only the beginning.<span className="mt-3 block text-[0.55em] leading-tight text-mute">Deployment is where engineering comes alive.</span></>}
        />

        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p data-reveal className="text-lg leading-relaxed text-slate-300 sm:text-xl">
              I’m an {profile.role} at Infinite Computer Solutions, working across Jenkins-based CI/CD,
              automated deployments and release management for enterprise Avaya products, plus full-stack
              and AI projects of my own.
            </p>
            <p data-reveal className="mt-5 text-lg leading-relaxed text-mute">
              {profile.tagline} I care about the whole journey: how code is built, validated, packaged,
              shipped to client environments and kept stable once it’s there.
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {highlights.map((h) => (
                <div data-reveal key={h.k} className="bg-graphite/90 p-5 sm:p-6">
                  <dt className="h-display text-3xl text-white sm:text-4xl">{h.k}</dt>
                  <dd className="mt-2 text-sm leading-snug text-mute">{h.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Workstation hub */}
          <div data-reveal className="relative mx-auto aspect-square w-full max-w-[520px]">
            <svg viewBox="-260 -260 520 520" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle r={R} fill="none" stroke="rgba(148,163,184,.12)" strokeDasharray="2 6" />
              <circle r={R + 70} fill="none" stroke="rgba(148,163,184,.06)" />
              {lifecycle.map((s, i) => {
                const a = (i / lifecycle.length) * Math.PI * 2 - Math.PI / 2
                const x = Math.cos(a) * (R + 40), y = Math.sin(a) * (R + 40)
                const next = (i + 1) % lifecycle.length
                const a2 = (next / lifecycle.length) * Math.PI * 2 - Math.PI / 2
                const on = hover === s.id
                return (
                  <g key={s.id}>
                    <line x1={0} y1={0} x2={x} y2={y} stroke={on ? '#22d3ee' : 'rgba(34,211,238,.25)'} className="flow" strokeWidth={on ? 1.6 : 1} />
                    <path
                      d={`M${x},${y} A${R + 40},${R + 40} 0 0 1 ${Math.cos(a2) * (R + 40)},${Math.sin(a2) * (R + 40)}`}
                      fill="none" stroke="rgba(59,130,246,.35)" className="flow"
                    />
                  </g>
                )
              })}
            </svg>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <figure className="relative w-[clamp(140px,34vw,200px)]">
                <div className="spin-slow absolute -inset-[10%] rounded-full border border-dashed border-cyan/25" aria-hidden />
                <div className="relative aspect-square overflow-hidden rounded-full bg-[#4f5bea] shadow-[0_0_60px_-10px_rgba(79,91,234,.7)] ring-1 ring-white/15">
                  <img
                    src="/assets/devops-loop.webp"
                    alt="Illustration of the DevOps infinity loop: build and operate as one continuous cycle"
                    width={420}
                    height={373}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full scale-[1.06] object-cover object-center"
                  />
                </div>
              </figure>
            </div>
            {lifecycle.map((s, i) => {
              const a = (i / lifecycle.length) * Math.PI * 2 - Math.PI / 2
              const left = 50 + (Math.cos(a) * (R + 40) / 520) * 100
              const top = 50 + (Math.sin(a) * (R + 40) / 520) * 100
              return (
                <button
                  key={s.id}
                  data-hover
                  onMouseEnter={() => setHover(s.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(s.id)}
                  onBlur={() => setHover(null)}
                  className="glass absolute -translate-x-1/2 -translate-y-1/2 rounded-xl px-3 py-2 text-center transition hover:border-cyan/50"
                  style={{ left: `${left}%`, top: `${top}%` }}
                >
                  <span className="block font-mono text-[10px] tracking-widest text-cyan">0{i + 1}</span>
                  <span className="block text-sm text-white">{s.label}</span>
                  <span className={`block max-w-[150px] overflow-hidden text-[11px] text-mute transition-all ${hover === s.id ? 'mt-1 max-h-12' : 'max-h-0'}`}>{s.note}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </Scene>
  )
}
