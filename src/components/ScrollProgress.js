'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Barre de progression du défilement, en haut de la page.
 * Utilise useSpring pour un effet fluide non-linéaire.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--fg)] origin-left z-[60]"
      aria-hidden="true"
    />
  );
}
