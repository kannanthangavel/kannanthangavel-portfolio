import Link from 'next/link';
import { PERSONAL } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer
      className="border-t px-16 py-8 flex flex-wrap items-center justify-between gap-4"
      style={{ borderColor: 'rgba(255,255,255,0.07)' }}
    >
      <div className="font-display font-semibold text-[13px] text-text-secondary">
        {PERSONAL.name} · {PERSONAL.role}
      </div>
      <div className="text-[12px] text-text-ghost">
        {PERSONAL.location} · Open to Remote &amp; Global Opportunities
      </div>
      <div className="flex gap-5">
        <a
          href={`mailto:${PERSONAL.email}`}
          className="text-[12px] text-text-ghost hover:text-white transition-colors"
        >
          Email
        </a>
        <a
          href={`https://${PERSONAL.linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-text-ghost hover:text-white transition-colors"
        >
          LinkedIn
        </a>
        <a
          href={`https://${PERSONAL.behance}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-text-ghost hover:text-white transition-colors"
        >
          Behance
        </a>
      </div>
    </footer>
  );
}
