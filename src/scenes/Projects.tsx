import { useState } from 'react'
import { Scene, SceneHead } from '../components/Scene'
import { projects, type Project } from '../data/content'

export default function Projects() {
  return (
    <Scene id="projects" className="py-28 sm:py-40">
      <NeuralBackdrop />
      <div data-depth className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SceneHead
          index="06"
          eyebrow="AI engineering lab"
          title={<>Systems that <span className="bg-gradient-to-r from-violet-300 to-cyan bg-clip-text text-transparent">analyse, reason & report.</span></>}
          intro="Things I built outside of work: a cloud operations platform, AI tools for engineering, climate data analysis and serverless analytics."
        />
        <div className="space-y-8">
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} flip={i % 2 === 1} />)}
        </div>
      </div>
    </Scene>
  )
}

function ProjectCard({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article
      data-reveal
      className="group relative overflow-hidden rounded-3xl border border-line bg-graphite/80 p-6 sm:p-10"
      style={{ background: `radial-gradient(ellipse at ${flip ? '0%' : '100%'} 0%, ${p.accent}1f, transparent 55%), rgba(12,15,21,.85)` }}
    >
      <div className={`grid items-center gap-10 lg:grid-cols-2 [&>*]:min-w-0 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-widest">
            <span style={{ color: p.accent }}>{p.short.toUpperCase()}</span>
            <span className="text-white/30">/</span>
            <span className="text-mute">{p.date}</span>
          </div>
          <h3 className="h-display mt-4 text-[clamp(2rem,4vw,3.25rem)]">{p.name}</h3>
          <p className="mt-5 leading-relaxed text-slate-300">{p.pitch}</p>

          {p.metrics && (
            <div className="mt-6 grid grid-cols-2 gap-3">
              {p.metrics.map((m) => (
                <div key={m.v} className="rounded-xl border border-line bg-ink/60 p-4">
                  <div className="h-display text-4xl" style={{ color: p.accent2 }}>{m.v}</div>
                  <div className="mt-1 text-xs leading-snug text-mute">{m.k}</div>
                </div>
              ))}
            </div>
          )}

          {p.notes && (
            <div className="mt-6 grid gap-2 sm:grid-cols-3">
              {p.notes.map((n) => (
                <div key={n.label} className="rounded-xl border border-line bg-ink/60 px-3.5 py-3">
                  <div className="font-mono text-[10px] tracking-widest text-mute">{n.label.toUpperCase()}</div>
                  <div className={`mt-1 flex items-center gap-1.5 text-[13px] ${n.live ? 'text-ok' : 'text-warn'}`}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'currentColor' }} />
                    {n.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                <span className="h-1 w-1 rounded-full" style={{ background: p.accent }} />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-md px-2.5 py-1 font-mono text-[11px]" style={{ background: `${p.accent}14`, color: p.accent, border: `1px solid ${p.accent}33` }}>{s}</span>
            ))}
          </div>
          {p.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full px-5 py-2.5 text-sm font-medium text-ink transition hover:brightness-110" style={{ background: p.accent }}>
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>

        <Screenshot p={p} />
      </div>
    </article>
  )
}

/** Shows the real screenshot if one exists at p.screenshot, or an honest placeholder if not. */
function Screenshot({ p }: { p: Project }) {
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')
  return (
    <div className="relative" style={{ perspective: '1200px' }}>
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-2xl transition-transform duration-700 group-hover:[transform:rotateY(-4deg)_rotateX(3deg)]">
        <div className="flex items-center gap-1.5 border-b border-white/5 bg-white/[0.03] px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="ml-3 truncate font-mono text-[10px] text-mute">{p.urlLabel ?? p.links[0]?.href.replace('https://', '') ?? p.name}</span>
        </div>
        {p.mock === 'ecommerce' ? <EcommerceMock /> : (
        <div className="relative aspect-[16/10]">
          {state !== 'missing' && (
            <img
              src={p.screenshot}
              alt={`${p.name} screenshot`}
              loading="lazy"
              decoding="async"
              onLoad={() => setState('ok')}
              onError={() => setState('missing')}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
          {state !== 'ok' && <Placeholder p={p} loading={state === 'loading'} />}
        </div>
        )}
      </div>
    </div>
  )
}

function Placeholder({ p, loading }: { p: Project; loading: boolean }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${p.accent}12, transparent 60%), #07090d` }}>
      <div className="grid-floor absolute inset-0 opacity-50" />
      <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full opacity-60" aria-hidden>
        {p.id === 'review' && [0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line x1="200" y1="125" x2={80 + i * 80} y2={i % 2 ? 50 : 200} stroke={p.accent} strokeOpacity=".4" className="flow" />
            <circle cx={80 + i * 80} cy={i % 2 ? 50 : 200} r="8" fill="none" stroke={p.accent2} />
          </g>
        ))}
        {p.id === 'review' && <circle cx="200" cy="125" r="18" fill="none" stroke={p.accent} strokeWidth="1.5" />}
        {p.id === 'aether' && (
          <polyline fill="none" stroke={p.accent} strokeWidth="1.5" points={Array.from({ length: 40 }, (_, i) => `${i * 10},${150 - Math.sin(i / 3) * 30 - (i % 5) * 4}`).join(' ')} />
        )}
        {p.id === 'aether' && Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 10} y={250 - ((i * 37) % 60) - 10} width="6" height={((i * 37) % 60) + 10} fill={p.accent2} opacity=".25" />)}
        {p.id === 'ecommerce' && [0, 1, 2].map((i) => <rect key={i} x={60 + i * 100} y="70" width="80" height="110" rx="8" fill="none" stroke={i === 1 ? p.accent2 : p.accent} strokeOpacity=".5" />)}
        {p.id === 'ecommerce' && <path d="M140 125 H160 M240 125 H260" stroke={p.accent} className="flow" />}
      </svg>
      <div className="absolute bottom-4 left-4 text-left">
        <p className="font-mono text-[10px] tracking-[0.25em]" style={{ color: p.accent }}>{loading ? 'LOADING PREVIEW…' : 'SCREENSHOT PENDING'}</p>
        {!loading && <p className="mt-2 px-6 font-mono text-[10px] text-mute">public{p.screenshot}</p>}
      </div>
    </div>
  )
}

function NeuralBackdrop() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 top-0 h-[600px] w-full opacity-[0.18]" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {Array.from({ length: 4 }, (_, l) =>
        Array.from({ length: 6 }, (_, n) => {
          const x = 150 + l * 300, y = 80 + n * 90
          return (
            <g key={`${l}-${n}`}>
              {l < 3 && Array.from({ length: 6 }, (_, m) => (
                <line key={m} x1={x} y1={y} x2={x + 300} y2={80 + m * 90} stroke="#a78bfa" strokeWidth=".5" />
              ))}
              <circle cx={x} cy={y} r="4" fill="#a78bfa" />
            </g>
          )
        }),
      )}
    </svg>
  )
}

/**
 * Concept illustration of the analytics product: one item compared across two
 * marketplaces with a recommendation and review sentiment. All figures are
 * sample data and the card says so; it is not a screenshot of a real system.
 */
function EcommerceMock() {
  const offers = [
    { store: 'Amazon', price: '₹1,64,900', rating: 4.5, reviews: '2,140', delivery: 'Tomorrow', extra: 'No-cost EMI', score: 86 },
    { store: 'Flipkart', price: '₹1,62,499', rating: 4.6, reviews: '3,870', delivery: '2 days', extra: '₹5,000 bank offer', score: 92 },
  ]
  const best = offers.reduce((a, b) => (b.score > a.score ? b : a))
  const reviews = [
    { who: 'Buyer · Bengaluru', stars: 5, text: 'Battery comfortably lasts a full day, and the camera zoom is a real upgrade.', store: 'Flipkart' },
    { who: 'Buyer · Hyderabad', stars: 4, text: 'Fast delivery and genuine box. A bit heavy for one-hand use.', store: 'Amazon' },
  ]
  const trend = [62, 60, 64, 58, 55, 57, 52, 50, 49, 47]
  return (
    <div className="relative bg-[#0a0d14] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[9px] tracking-[0.2em]">
        <span className="text-sky-300">PRICE INTELLIGENCE · COMPARE</span>
        <span className="rounded border border-warn/30 px-1.5 py-0.5 text-warn">CONCEPT · SAMPLE DATA</span>
      </div>

      <div className="flex gap-4">
        {/* product */}
        <div className="flex w-[30%] shrink-0 flex-col items-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-3">
          <div className="relative mt-1 h-[92px] w-[48px] rounded-[12px] border border-white/25 bg-gradient-to-br from-[#3a3f4b] via-[#1d2028] to-[#2b2f38] shadow-[0_8px_30px_-8px_rgba(96,165,250,.5)]">
            <div className="absolute left-1.5 top-1.5 grid h-[24px] w-[24px] grid-cols-2 gap-[2px] rounded-[7px] bg-black/50 p-[3px]">
              {[0, 1, 2, 3].map((i) => <span key={i} className={`rounded-full ${i === 3 ? 'bg-transparent' : 'bg-[#0b0d12] ring-1 ring-white/20'}`} />)}
            </div>
          </div>
          <p className="mt-3 text-center text-[12px] font-medium leading-tight text-white">iPhone 18 Pro Max</p>
          <p className="text-[10px] text-mute">256 GB · Desert Titanium</p>
          <svg viewBox="0 0 100 30" className="mt-2 w-full">
            <polyline points={trend.map((v, i) => `${i * 11},${v - 30}`).join(' ')} fill="none" stroke="#34d399" strokeWidth="1.5" />
          </svg>
          <p className="font-mono text-[9px] text-ok">▼ 4.2% in 30 days</p>
        </div>

        {/* offers */}
        <div className="min-w-0 flex-1 space-y-2">
          {offers.map((o) => {
            const isBest = o === best
            return (
              <div key={o.store} className={`relative rounded-xl border p-2.5 ${isBest ? 'border-ok/50 bg-ok/[0.06]' : 'border-white/10 bg-white/[0.02]'}`}>
                {isBest && <span className="absolute -top-2 right-2 rounded-full bg-ok px-2 py-0.5 font-mono text-[8px] font-medium tracking-wider text-ink">BEST TO BUY</span>}
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[12px] font-medium text-white">{o.store}</span>
                  <span className="font-mono text-[13px] text-white">{o.price}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] text-mute">
                  <span className="text-warn">★ {o.rating}</span>
                  <span>{o.reviews} reviews</span>
                  <span>🚚 {o.delivery}</span>
                  <span className="text-sky-300">{o.extra}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="h-1 flex-1 overflow-hidden rounded bg-white/10">
                    <span className="block h-full rounded" style={{ width: `${o.score}%`, background: isBest ? '#34d399' : '#60a5fa' }} />
                  </span>
                  <span className="font-mono text-[9px] text-mute">value {o.score}</span>
                </div>
              </div>
            )
          })}
          <div className="flex items-center gap-2 rounded-lg border border-white/10 px-2.5 py-1.5 text-[10px]">
            <span className="text-mute">Review sentiment</span>
            <span className="flex h-1.5 flex-1 overflow-hidden rounded">
              <span className="bg-ok" style={{ width: '81%' }} /><span className="bg-warn" style={{ width: '12%' }} /><span className="bg-[#f87171]" style={{ width: '7%' }} />
            </span>
            <span className="font-mono text-ok">81% +</span>
          </div>
        </div>
      </div>

      {/* reviews */}
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {reviews.map((r) => (
          <div key={r.who} className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-warn">{'★'.repeat(r.stars)}<span className="text-white/20">{'★'.repeat(5 - r.stars)}</span></span>
              <span className="font-mono text-mute">{r.store}</span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-slate-300">“{r.text}”</p>
            <p className="mt-1 text-[9px] text-mute">{r.who}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-[9px] text-mute/70">Illustrative concept of the dashboard. Prices, ratings and reviews are sample data.</p>
    </div>
  )
}
