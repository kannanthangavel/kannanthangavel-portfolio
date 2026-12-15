import { GrainOverlay } from '../motion/BackgroundSystem'

const TOP_TRACK_ITEMS = [
  { label: 'User Experience', accent: '#0AE448', spin: 240 },
  { label: 'Product Systems', accent: '#00BAE2', spin: -240 },
  { label: 'Design to Code', accent: '#FF8709', spin: 240 },
  { label: 'Information Architecture', accent: '#0AE448', spin: -240 },
  { label: 'Interaction Design', accent: '#F100CB', spin: 240 },
]

const BOTTOM_TRACK_ITEMS = [
  { label: 'Design Thinking', accent: '#00BAE2', spin: -240 },
  { label: 'Accessible Interfaces', accent: '#0AE448', spin: 240 },
  { label: 'Visual Hierarchy', accent: '#FF8709', spin: -240 },
  { label: 'Rapid Prototyping', accent: '#0AE448', spin: 240 },
  { label: 'Frontend Handoff', accent: '#00BAE2', spin: -240 },
]

function SparkleDivider({ accent, spin }) {
  return (
    <span
      data-parallax-rotate={spin}
      aria-hidden="true"
      className="inline-flex items-center justify-center shrink-0"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
          fill={accent}
        />
      </svg>
    </span>
  )
}

export function KineticRibbon() {
  return (
    <section
      aria-label="Design Craft Disciplines"
      className="relative overflow-hidden border-y border-[#42433D]/55 bg-[#121514] py-6 md:py-8 select-none"
    >
      <GrainOverlay opacity={0.055} />
      <div className="relative z-10 space-y-3.5 md:space-y-4">
        {/* Track 1 — Slides Right as you scroll Down */}
        <div className="overflow-hidden">
          <div
            data-parallax-x="-7"
            className="flex items-center gap-6 md:gap-9 whitespace-nowrap will-change-transform -ml-[10%]"
          >
            {[...TOP_TRACK_ITEMS, ...TOP_TRACK_ITEMS].map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="inline-flex items-center gap-6 md:gap-9 shrink-0">
                <span className="font-display text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-tight text-[#FFFCE1]">
                  {item.label}
                </span>
                <SparkleDivider accent={item.accent} spin={item.spin} />
              </div>
            ))}
          </div>
        </div>

        {/* Track 2 — Counter-glides Left as you scroll Down */}
        <div className="overflow-hidden">
          <div
            data-parallax-x="7"
            className="flex items-center gap-6 md:gap-9 whitespace-nowrap will-change-transform -ml-[18%]"
          >
            {[...BOTTOM_TRACK_ITEMS, ...BOTTOM_TRACK_ITEMS].map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="inline-flex items-center gap-6 md:gap-9 shrink-0">
                <span className="kinetic-outline-text font-display text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-tight">
                  {item.label}
                </span>
                <SparkleDivider accent={item.accent} spin={item.spin} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
