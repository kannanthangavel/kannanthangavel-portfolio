import { useState } from 'react'

/**
 * Renders the exported project asset cleanly at its native aspect ratio with consistent
 * corner radius (zero edge clipping). Falls back to a bespoke schematic if missing.
 */
export function ProjectVisualPreview({ project, className = '', contain = false }) {
  const [imgErr, setImgErr] = useState(false)

  if (project.imageSrc && !imgErr) {
    return (
      <img
        src={project.imageSrc}
        alt={`${project.title} design showcase`}
        loading="eager"
        decoding="async"
        onError={() => setImgErr(true)}
        className={`block w-full rounded-[22px] thumb-inner ${
          contain ? 'h-full object-contain' : 'h-auto object-contain'
        } ${className}`}
      />
    )
  }

  const slug = project.slug || project.id

  if (slug === 'worldcon27') {
    return (
      <div className="preserve-dark w-full aspect-[16/10.5] rounded-[22px] bg-gradient-to-br from-[#0F1B1D] via-[#0E100F] to-[#11241B] p-5 sm:p-6 flex flex-col justify-between text-[#FFFCE1] border border-[#00BAE2]/40 thumb-inner">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#00BAE2]/15 border border-[#00BAE2]/45 px-3 py-0.5 text-[10px] font-semibold text-[#A6EFFF]">
            March 18–21, 2027
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0AE448]">
            Design &amp; Marketing Lead
          </span>
        </div>

        <div className="my-auto py-3">
          <p className="text-[11px] uppercase tracking-widest text-[#00BAE2] font-semibold">
            International Medical Summit
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FFFCE1]">
            WORLDCon&apos;27
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#BBBAA6]">
            International Summit on Advanced Coloproctology
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#42433D]/50 text-[10px]">
          <div className="rounded-lg bg-white/5 px-2.5 py-1.5">
            <span className="text-[#BBBAA6] block">Venue</span>
            <span className="font-semibold text-[#FFFCE1]">NIMHANS, Bengaluru</span>
          </div>
          <div className="rounded-lg bg-white/5 px-2.5 py-1.5">
            <span className="text-[#BBBAA6] block">Digital</span>
            <span className="font-semibold text-[#00BAE2]">Website &amp; Registration</span>
          </div>
          <div className="rounded-lg bg-white/5 px-2.5 py-1.5">
            <span className="text-[#BBBAA6] block">Campaigns</span>
            <span className="font-semibold text-[#0AE448]">Posters &amp; Social</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full aspect-[16/10] rounded-[22px] bg-[#151817] p-6 flex items-center justify-center text-center thumb-inner">
      <div>
        <p className="font-display text-base font-semibold text-[#FFFCE1]">{project.title}</p>
        <p className="mt-1 text-xs text-[#BBBAA6]">{project.category}</p>
      </div>
    </div>
  )
}
