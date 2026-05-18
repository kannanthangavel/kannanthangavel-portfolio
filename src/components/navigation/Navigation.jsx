'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work' },
  { label: 'Case Study', href: '/case-study' },
  { label: 'Projects', href: '/projects' },
  { label: 'Resume', href: '/resume' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close drawer on route change */
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-[900] flex items-center justify-between px-16 h-[68px] border-b transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(3,6,16,0.92)'
            : 'rgba(3,6,16,0.65)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderColor: 'rgba(255,255,255,0.07)',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display font-semibold text-sm text-white tracking-tight"
        >
          <span
            className="w-[7px] h-[7px] rounded-full bg-violet animate-breathe"
            style={{ boxShadow: '0 0 10px rgba(124,92,255,0.6)' }}
          />
          Kannan Thangavel
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || (link.href.startsWith('/#') && pathname === '/');
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-all ${
                    active
                      ? 'text-white bg-white/[0.07]'
                      : 'text-text-muted hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/resume#contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-semibold bg-violet text-white transition-all hover:-translate-y-0.5 hover:shadow-glow-sm"
          >
            Get in Touch
          </Link>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-9 h-9 border rounded-[10px] transition-all"
            style={{ borderColor: 'rgba(255,255,255,0.1)' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-4 h-4 text-text-secondary" />
            ) : (
              <Menu className="w-4 h-4 text-text-secondary" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[68px] left-0 right-0 z-[899] border-b px-6 pt-5 pb-8"
            style={{
              background: 'rgba(3,6,16,0.97)',
              backdropFilter: 'blur(24px)',
              borderColor: 'rgba(255,255,255,0.07)',
            }}
          >
            <ul className="list-none flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block px-4 py-3 rounded-xl text-base font-medium text-text-secondary hover:bg-white/[0.05] hover:text-white transition-all"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2">
                <Link
                  href="/resume#contact"
                  className="block px-4 py-3 rounded-xl text-base font-semibold text-violet hover:bg-violet/10 transition-all"
                >
                  Get in Touch →
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
