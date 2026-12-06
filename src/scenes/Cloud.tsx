import { useState } from 'react'
import { Scene, SceneHead } from '../components/Scene'
import { prefersReducedMotion } from '../lib/motion'

type N = { id: string; x: number; y: number; w?: number; h?: number; label: string; sub: string; c: string; lane: 1 | 2; info: string }

// Lane 1: enterprise delivery (work at Infinite Computer Solutions, per resume)
// Lane 2: project cloud stack (AETHER, AI Review Assistant, E-Commerce Analytics)
const nodes: N[] = [
  { id: 'git', lane: 1, x: 85, y: 165, label: 'Git · GitHub', sub: 'source control', c: '#e2e8f0', info: 'Every change starts as a versioned commit. Git and GitHub are core tools in my workflow, at work and in projects.' },
  { id: 'jenkins', lane: 1, x: 255, y: 165, label: 'Jenkins', sub: 'CI/CD pipelines', c: '#fbbf24', info: 'Managed Jenkins-based CI/CD pipelines and automated deployments for enterprise Avaya products, streamlining build, integration and release.' },
  { id: 'docker', lane: 1, x: 425, y: 165, label: 'Docker', sub: 'containers', c: '#22d3ee', info: 'Used Docker while troubleshooting build failures, deployment issues and environment incidents.' },
  { id: 'k8s', lane: 1, x: 615, y: 165, w: 150, h: 150, label: 'Kubernetes', sub: 'orchestration', c: '#818cf8', info: 'Kubernetes is part of the toolset (with Linux and Shell Scripting) used to keep product deployments, upgrades and maintenance reliable.' },
  { id: 'envs', lane: 1, x: 860, y: 165, w: 150, h: 190, label: 'Client environments', sub: 'multi-client', c: '#34d399', info: 'Releases, patches and version upgrades delivered across multiple enterprise client environments for CM, SMGR, SM and AES, with audits and release validation.' },
  { id: 'web', lane: 2, x: 85, y: 420, label: 'React · Vite', sub: 'frontend', c: '#60a5fa', info: 'React.js + TypeScript + Vite frontends: the AETHER dashboard and the AI Review Assistant UI.' },
  { id: 'vercel', lane: 2, x: 255, y: 420, label: 'Vercel', sub: 'hosting', c: '#f8fafc', info: 'AETHER (Climate Hazard Observatory) is deployed on Vercel.' },
  { id: 'api', lane: 2, x: 425, y: 420, label: 'FastAPI', sub: 'Python · REST', c: '#34d399', info: 'FastAPI services power AETHER (with caching and persistence) and the multi-agent AI Review Assistant.' },
  { id: 'fn', lane: 2, x: 615, y: 420, label: 'Cloud functions', sub: 'serverless', c: '#fb923c', info: 'E-Commerce Analytics Platform: optimised cloud function triggers cut analytics response time by 35%.' },
  { id: 'db', lane: 2, x: 800, y: 420, w: 140, label: 'MongoDB · MySQL', sub: 'data layer', c: '#f472b6', info: 'MongoDB for AETHER data persistence; MySQL among the databases I work with.' },
  { id: 'ext', lane: 2, x: 940, y: 420, w: 90, label: 'APIs', sub: 'ERA5 · LLMs', c: '#a78bfa', info: 'External data and models: ERA5 weather datasets via Open-Meteo for AETHER, Llama 3 for the AI Review Assistant.' },
]
const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
const edges: [string, string][] = [['git', 'jenkins'], ['jenkins', 'docker'], ['docker', 'k8s'], ['k8s', 'envs'], ['web', 'vercel'], ['vercel', 'api'], ['api', 'fn'], ['fn', 'db'], ['db', 'ext']]
const products = ['CM', 'SMGR', 'SM', 'AES']

const W = (n: N) => n.w ?? 128
const H = (n: N) => n.h ?? 56

export default function Cloud() {
  const [sel, setSel] = useState<N>(byId.jenkins)
  const motion = !prefersReducedMotion()

  const pathOf = (a: N, b: N) => {
    const x1 = a.x + W(a) / 2, x2 = b.x - W(b) / 2
    return `M${x1},${a.y} L${x2},${b.y}`
  }

  return (
    <Scene id="cloud" className="py-28 sm:py-40">
      <div data-depth className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SceneHead
          index="04"
          eyebrow="Cloud engineering environment"
          title={<>Two lanes, <span className="text-gradient">one discipline.</span></>}
          intro="The top lane is the enterprise delivery flow I work in every day. The bottom lane is the cloud stack behind my own projects. Click any node."
        />

        <div data-reveal className="glass relative overflow-hidden rounded-3xl p-3 sm:p-6">
          <div className="grid-floor absolute inset-0 opacity-30" aria-hidden />
          <div className="relative -mx-3 overflow-x-auto px-3 sm:mx-0 sm:px-0">
            <svg viewBox="0 0 1000 510" className="w-full min-w-[760px]" role="img" aria-label="Cloud architecture: enterprise delivery lane from Git to Jenkins, Docker, Kubernetes and client environments; project lane from React to Vercel, FastAPI, cloud functions, databases and external APIs">
              <defs>
                <radialGradient id="pk"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
              </defs>

              {/* lanes */}
              <rect x="8" y="22" width="984" height="268" rx="18" fill="rgba(251,191,36,.025)" stroke="rgba(251,191,36,.18)" strokeDasharray="3 6" />
              <text x="28" y="48" fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="2.5">LANE 01 · ENTERPRISE DELIVERY · AVAYA RELEASES</text>
              <rect x="8" y="320" width="984" height="180" rx="18" fill="rgba(96,165,250,.025)" stroke="rgba(96,165,250,.2)" strokeDasharray="3 6" />
              <text x="28" y="346" fill="#60a5fa" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="2.5">LANE 02 · PROJECT CLOUD STACK</text>
              <g fontFamily="JetBrains Mono" fontSize="10">
                <text x="972" y="346" textAnchor="end" fill="#8b95a7">platforms: <tspan fill="#e2e8f0">Vercel · VirtualBox</tspan> · familiar: <tspan fill="#22d3ee">AWS · Azure</tspan></text>
              </g>

              {/* edges + packets */}
              {edges.map(([a, b], i) => {
                const A = byId[a], B = byId[b]
                const d = pathOf(A, B)
                const hot = sel.id === a || sel.id === b
                return (
                  <g key={a + b}>
                    <path d={d} stroke="rgba(148,163,184,.18)" strokeWidth="2" />
                    <path d={d} stroke={B.c} strokeOpacity={hot ? 0.95 : 0.5} strokeWidth={hot ? 2 : 1.4} className="flow" />
                    {motion && (
                      <circle r="4" fill={B.c}>
                        <animateMotion dur={`${1.6 + (i % 3) * 0.3}s`} repeatCount="indefinite" path={d} begin={`${i * 0.25}s`} />
                      </circle>
                    )}
                  </g>
                )
              })}

              {/* nodes */}
              {nodes.map((n) => {
                const w = W(n), h = H(n), on = sel.id === n.id
                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x - w / 2},${n.y - h / 2})`}
                    onClick={() => setSel(n)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSel(n)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${n.label}: ${n.sub}`}
                    aria-pressed={on}
                    className="cursor-pointer outline-none"
                    data-hover
                  >
                    {on && <rect x="-5" y="-5" width={w + 10} height={h + 10} rx="15" fill="none" stroke={n.c} strokeOpacity=".35" strokeWidth="6" />}
                    <rect width={w} height={h} rx="11" fill={on ? '#141a26' : '#0c0f15'} stroke={n.c} strokeOpacity={on ? 1 : 0.5} strokeWidth={on ? 1.6 : 1} />
                    <circle cx="11" cy="11" r="3" fill={n.c} className="pulse-dot" style={{ transformOrigin: '11px 11px' }} />
                    <text x={w / 2} y={n.id === 'k8s' || n.id === 'envs' ? 24 : 25} textAnchor="middle" fill="#fff" fontSize="12.5" fontFamily="Inter Tight" fontWeight="500">{n.label}</text>
                    <text x={w / 2} y={n.id === 'k8s' || n.id === 'envs' ? 39 : 42} textAnchor="middle" fill="#8b95a7" fontSize="9" fontFamily="JetBrains Mono">{n.sub}</text>

                    {n.id === 'k8s' && (
                      <g transform="translate(18,54)">
                        {Array.from({ length: 6 }, (_, i) => (
                          <g key={i} transform={`translate(${(i % 3) * 40},${Math.floor(i / 3) * 40})`}>
                            <rect width="32" height="32" rx="7" fill="rgba(129,140,248,.12)" stroke="#818cf8" strokeOpacity=".55" />
                            <circle cx="16" cy="16" r="5" fill="#818cf8" opacity=".8" className="pulse-dot" style={{ transformOrigin: '16px 16px', animationDelay: `${i * 0.3}s` }} />
                          </g>
                        ))}
                      </g>
                    )}
                    {n.id === 'envs' && (
                      <g transform="translate(14,52)">
                        {products.map((p, i) => (
                          <g key={p} transform={`translate(0,${i * 32})`}>
                            <rect width={w - 28} height="26" rx="6" fill="rgba(52,211,153,.08)" stroke="#34d399" strokeOpacity=".4" />
                            <text x="10" y="17" fill="#e2e8f0" fontSize="10.5" fontFamily="JetBrains Mono">{p}</text>
                            <text x={w - 38} y="17" textAnchor="end" fill="#34d399" fontSize="9" fontFamily="JetBrains Mono">✓ v-ok</text>
                          </g>
                        ))}
                      </g>
                    )}
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Selected node detail */}
          <div className="relative mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-ink/70 p-5 sm:flex-row sm:items-center sm:gap-6" aria-live="polite">
            <div className="flex shrink-0 items-center gap-3 sm:w-56">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: sel.c, boxShadow: `0 0 14px ${sel.c}` }} />
              <div>
                <p className="text-lg font-medium text-white">{sel.label}</p>
                <p className="font-mono text-[10px] tracking-widest text-mute">{sel.lane === 1 ? 'ENTERPRISE DELIVERY' : 'PROJECT STACK'}</p>
              </div>
            </div>
            <p className="leading-relaxed text-slate-300">{sel.info}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Info data-reveal title="Hands-on" color="#34d399" items={['Jenkins CI/CD & automated deployments', 'Docker · Kubernetes · Linux · Shell', 'Serverless functions · Vercel · VirtualBox']} />
          <Info data-reveal title="Familiar with" color="#22d3ee" items={['AWS', 'Azure']} note="Working familiarity, backed by AWS Skills Builder (AI & ML) and Oracle OCI Foundation Associate coursework." />
          <Info data-reveal title="Networking" color="#94a3b8" items={['TCP/IP · DNS · HTTP/HTTPS', 'VPN · Firewalls', 'OSI Model']} />
        </div>
      </div>
    </Scene>
  )
}

function Info({ title, items, color, note, ...rest }: { title: string; items: string[]; color: string; note?: string; 'data-reveal'?: boolean }) {
  return (
    <div {...rest} className="glass rounded-2xl p-6">
      <p className="font-mono text-[11px] tracking-[0.2em]" style={{ color }}>{title.toUpperCase()}</p>
      <ul className="mt-4 space-y-2">
        {items.map((i) => <li key={i} className="text-slate-200">{i}</li>)}
      </ul>
      {note && <p className="mt-4 text-xs leading-relaxed text-mute">{note}</p>}
    </div>
  )
}
