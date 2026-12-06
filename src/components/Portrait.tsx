import { profile } from '../data/content'

/**
 * Vivek's original photograph, unaltered. Only presentation is added:
 * a radial mask and shade that recede the original backdrop into the dark scene,
 * plus a faint cyan/violet rim light. Face, colours and features are untouched.
 */
export default function Portrait({ size = 'lg', className = '' }: { size?: 'lg' | 'sm'; className?: string }) {
  const dim = size === 'lg' ? 'w-[min(78vw,380px)]' : 'w-[min(60vw,260px)]'
  return (
    <figure className={`relative aspect-square ${dim} ${className}`}>
      {/* orbit rings */}
      <div className="spin-slow absolute -inset-[9%] rounded-full border border-dashed border-cyan/25" aria-hidden />
      <div className="spin-slower absolute -inset-[17%] rounded-full border border-white/[0.06]" aria-hidden>
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_14px_#22d3ee]" />
        <span className="absolute bottom-[14%] right-[6%] h-1.5 w-1.5 rounded-full bg-ok" />
      </div>
      <div className="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#1a2333,#07090d_70%)]">
        <img
          src={profile.photo}
          alt="Portrait of Vivek Palaparthy"
          width={337}
          height={315}
          decoding="async"
          fetchPriority="high"
          className="portrait-img absolute inset-0 h-full w-full scale-[1.12] object-cover object-[50%_35%]"
        />
        <div className="portrait-shade absolute inset-0" aria-hidden />
        <div className="portrait-rim absolute inset-0" aria-hidden />
      </div>
      <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" aria-hidden />
    </figure>
  )
}
