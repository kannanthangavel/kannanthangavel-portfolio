'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Navigation from '@/components/navigation/Navigation';
import Footer from '@/components/layout/Footer';
import { pageTransition, staggerContainer, fadeUp } from '@/lib/motionVariants';
import { useReveal } from '@/hooks/useReveal';

const PROJECTS = [
  {
    id: 'san',
    num: 'Project 02',
    category: 'Web Design',
    icon: '🏫',
    title: 'SAN Technovation Website',
    body: 'Modernizing the digital presence of a training institute while improving information clarity, course discoverability, and student engagement. The challenge was translating a dense course catalog into an inviting, scannable experience that converts visitors into enrolled students without losing the institution\'s credibility.',
    chips: ['Information Architecture', 'Responsive Design', 'Student UX', 'Course Discovery', 'Brand-aligned Layouts'],
    iconBg: 'rgba(34,197,94,0.04)',
  },
  {
    id: 'vpls',
    num: 'Project 03',
    category: 'Corporate UX',
    icon: '🏢',
    title: 'VPLS Website',
    body: 'Creating a business-focused corporate website with improved content structure and conversion-oriented layouts. The project involved direct client requirement handling — translating business goals into clear information hierarchy and responsive UI patterns that support lead generation objectives. A strong exercise in business-aware UX thinking.',
    chips: ['Corporate UX', 'Conversion IA', 'Layout Hierarchy', 'Client Requirements', 'Responsive UI'],
    iconBg: 'rgba(124,92,255,0.04)',
  },
  {
    id: 'motor',
    num: 'Project 04',
    category: 'Industrial Mobile UX',
    icon: '⚙️',
    title: 'Motor Starting Mobile Application',
    body: 'Simplifying industrial motor control systems with mobile-first interaction design. The challenge was creating a functional, low-error interface for operational environments where cognitive load must be minimal and critical actions need clear affordance, strong visual hierarchy, and confirmation patterns that prevent costly operational mistakes.',
    chips: ['Industrial UX', 'Mobile-first Design', 'Functional Interaction', 'Reduced Complexity', 'Operational Usability'],
    iconBg: 'rgba(249,115,22,0.04)',
  },
];

const CREATIVE = [
  { icon: '🎨', title: 'Poster & Banner Design', text: 'Marketing and promotional design across digital and print formats.' },
  { icon: '✏️', title: 'Logo & Brand Identity', text: 'Logo design and visual identity work translating brand values into cohesive systems.' },
  { icon: '📱', title: 'Social Media Creatives', text: 'Consistent social content templates and campaign visuals aligned to brand guidelines.' },
  { icon: '🎓', title: 'UI/UX Mentorship Materials', text: 'Educational visual materials for internal team mentorship on design principles and product thinking.' },
  { icon: '🖥', title: 'Product UI Exploration', text: 'Early-stage conceptual UI exploration and design direction testing for new product features.' },
  { icon: '📐', title: 'Design System Components', text: 'Component library documentation and design system consistency across product touchpoints.' },
];

function ProjectRow({ project }) {
  const { ref, isVisible } = useReveal();

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className="glass-card rounded-3xl grid grid-cols-1 md:grid-cols-[240px_1fr] overflow-hidden cursor-default"
      style={{ transition: 'border-color 0.3s, transform 0.5s, box-shadow 0.5s' }}
    >
      <div
        className="h-[180px] md:h-auto flex items-center justify-center text-[44px] border-b md:border-b-0 md:border-r"
        style={{ background: project.iconBg, borderColor: 'rgba(255,255,255,0.07)' }}
      >
        {project.icon}
      </div>
      <div className="p-8 md:p-10">
        <p className="font-mono text-[11px] font-medium text-text-ghost uppercase tracking-[0.1em] mb-2.5">
          {project.num} · {project.category}
        </p>
        <h3 className="font-display font-bold text-[24px] tracking-tight mb-2.5">{project.title}</h3>
        <p className="text-[14.5px] text-text-secondary leading-[1.75] mb-5">{project.body}</p>
        <div className="flex flex-wrap gap-2">
          {project.chips.map((c) => <span key={c} className="chip">{c}</span>)}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const { ref: creativeRef, isVisible: creativeVisible } = useReveal();

  return (
    <>
      <Navigation />
      <motion.main {...pageTransition} className="pt-[130px] pb-20 px-16">
        <div className="max-w-[1100px] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-text-muted hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
          <div className="eyebrow mb-4">All Projects</div>
          <h1
            className="font-display font-bold leading-[1.1] tracking-[-0.025em] mb-3"
            style={{ fontSize: 'clamp(28px, 3.5vw, 46px)' }}
          >
            Additional Work & Contributions
          </h1>
          <p className="text-[17px] leading-[1.8] text-text-secondary max-w-[620px] mb-16">
            Beyond the flagship case study, these projects demonstrate range across corporate web
            design, industrial mobile UX, and creative visual design.
          </p>

          <div className="flex flex-col gap-6">
            {PROJECTS.map((p) => <ProjectRow key={p.id} project={p} />)}
          </div>

          {/* Creative section */}
          <div className="mt-20">
            <div className="eyebrow mb-4">Creative Work</div>
            <h2
              className="font-display font-bold tracking-[-0.02em] mb-3"
              style={{ fontSize: 'clamp(22px, 2.5vw, 32px)' }}
            >
              Visual Design & Brand Contributions
            </h2>
            <p className="text-[15px] text-text-secondary max-w-[580px] mb-8">
              Alongside product design, contributed to visual identity, marketing collateral, and
              brand communication for internal and client projects.
            </p>
            <motion.div
              ref={creativeRef}
              variants={staggerContainer(0.08)}
              initial="hidden"
              animate={creativeVisible ? 'visible' : 'hidden'}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {CREATIVE.map((c) => (
                <motion.div
                  key={c.title}
                  variants={fadeUp}
                  className="glass-card glass-lift rounded-[18px] p-6 cursor-default"
                >
                  <div className="text-[24px] mb-3">{c.icon}</div>
                  <h3 className="font-display font-bold text-[15px] mb-1.5">{c.title}</h3>
                  <p className="text-[13px] text-text-muted leading-[1.6]">{c.text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[13.5px] font-semibold text-text-secondary border hover:bg-white/[0.09] hover:text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Link>
            <Link
              href="/case-study"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[13.5px] font-semibold text-text-secondary border hover:bg-white/[0.09] hover:text-white transition-all hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}
            >
              View Case Study →
            </Link>
          </div>
        </div>
      </motion.main>
      <Footer />
    </>
  );
}
