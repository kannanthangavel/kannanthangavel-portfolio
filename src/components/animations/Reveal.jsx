'use client';

import { motion } from 'framer-motion';
import { useReveal } from '@/hooks/useReveal';
import { fadeUp } from '@/lib/motionVariants';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variants = fadeUp,
  as = 'div',
}) {
  const { ref, isVisible } = useReveal();
  const Tag = motion[as] || motion.div;

  return (
    <Tag
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      custom={delay}
      className={className}
      style={
        delay
          ? { transitionDelay: `${delay}s` }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
