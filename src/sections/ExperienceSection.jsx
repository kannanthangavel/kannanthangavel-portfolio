'use client';

import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/useReveal';
import { staggerContainer, fadeUp } from '@/lib/motionVariants';
import { TIMELINE } from '@/data/portfolio';

const TYPE_COLORS = {
  work: { dot: 'bg-violet', glow: 'rgba(124,92,255,0.55)', text: 'text-violet-light' },
  learning: { dot: 'bg-jade', glow: 'rgba(34,197,94,0.5)', text: 'text-jade' },
  education: { dot: 'bg-text-ghost', glow: 'none', text: 'text-text-ghost' },
};

export default function ExperienceSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="experience" className="section-wrapper">
      <div className="container-lg">
        <div className="eyebrow mb-4">Career</div>
        <h2
          className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-3"
          style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
        >
          Where the Work Happened
        </h2>
        <p className="text-[17px] leading-[1.8] text-text-secondary max-w-[580px] mb-16">
          From retail operations to product design — a career path that built real business instincts before touching a design tool.
        </p>

        <motion.div
          ref={ref}
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Vertical line */}
          <div
            className="absolute left-[7px] top-1 bottom-1 w-px"
            style={{
              background: 'linear-gradient(to bottom, #7C5CFF 0%, rgba(124,92,255,0.08) 100%)',
            }}
          />

          {TIMELINE.map((item, idx) => {
            const colors = TYPE_COLORS[item.type] || TYPE_COLORS.work;
            return (
              <motion.div
                key={item.id}
                variants={fadeUp}
                className="relative flex gap-8 pl-10 pb-16 last:pb-0"
              >
                {/* Dot */}
                <div
                  className={`tl-dot absolute left-0 top-0.5 ${colors.dot}`}
                  style={
                    colors.glow !== 'none'
                      ? { boxShadow: `0 0 16px ${colors.glow}` }
                      : {}
                  }
                />

                <div className="flex-1">
                  <p
                    className={`font-mono text-[11px] font-medium tracking-[0.1em] uppercase mb-2.5 ${colors.text}`}
                  >
                    {item.period}
                    {item.current && (
                      <span
                        className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold"
                        style={{ background: 'rgba(34,197,94,0.12)', color: '#22C55E', border: '1px solid rgba(34,197,94,0.2)' }}
                      >
                        <span className="w-1 h-1 rounded-full bg-jade animate-breathe" />
                        Current
                      </span>
                    )}
                  </p>
                  <h3 className="font-display font-bold text-[22px] tracking-tight mb-1">
                    {item.role}
                  </h3>
                  <p className="text-[15px] text-text-secondary font-medium mb-4">{item.org}</p>
                  <p className="text-[14px] text-text-muted leading-[1.75] mb-5 max-w-[640px]">
                    {item.summary}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[13px] text-text-muted">
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                          style={{ background: '#7C5CFF' }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
