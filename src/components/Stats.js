'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { stats } from '@/lib/site';

/**
 * Section STATS avec compteurs qui s'animent quand visibles.
 * Style éditorial avec chiffres géants.
 */
export default function Stats() {
  return (
    <section className="border-b border-[var(--border)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-px bg-[var(--border)] lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Carte individuelle d'une stat — anime le chiffre quand on entre dans le viewport.
 */
function StatCard({ stat, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[var(--bg)] p-8 md:p-12"
    >
      <div className="flex items-baseline gap-1">
        <Counter
          target={stat.value}
          inView={inView}
          decimals={stat.decimals || 0}
        />
        <span className="font-display text-3xl font-light text-[var(--muted)] md:text-4xl">
          {stat.suffix}
        </span>
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
        {stat.label}
      </p>
    </motion.div>
  );
}

/**
 * Compteur numérique animé via framer-motion.
 * Utilise useMotionValue + animate pour interpoler de 0 à target.
 */
function Counter({ target, inView, decimals }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    latest.toFixed(decimals)
  );
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
    });
    const unsub = rounded.on('change', (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [inView, target, count, rounded]);

  return (
    <span className="huge-number font-display text-5xl font-light leading-none tracking-tight md:text-6xl lg:text-7xl">
      {display}
    </span>
  );
}
