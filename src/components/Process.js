'use client';

import { motion } from 'framer-motion';
import { process } from '@/lib/site';

/**
 * Section PROCESS — étapes d'intervention en timeline verticale.
 * Alternance gauche/droite en desktop, empilement en mobile.
 */
export default function Process() {
  return (
    <section
      id="process"
      className="relative border-t border-[var(--border)] bg-[var(--bg-soft)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* En-tête */}
        <div className="mb-20 md:grid md:grid-cols-12 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7 }}
            className="md:col-span-3"
          >
            <span className="section-number">— 02 / Process</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 md:col-span-9 md:mt-0"
          >
            <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tightest md:text-6xl">
              Simple,<br />
              <span className="italic text-[var(--muted)]">de A à Z.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)]">
              Quatre étapes claires, de votre premier appel jusqu&apos;à la livraison du chantier.
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Ligne centrale qui se révèle */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '0px 0px -100px 0px' }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="process-line origin-top"
          />

          <div className="space-y-12 md:space-y-20">
            {process.map((step, i) => (
              <ProcessStep key={step.step} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative flex items-start gap-6 md:items-center md:gap-12 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Pastille numérotée sur la ligne */}
      <div className="relative z-10 flex-shrink-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] font-display text-sm tabular-nums md:h-12 md:w-12">
          {step.step}
        </div>
      </div>

      {/* Carte */}
      <div className={`flex-1 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
        <h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
          {step.title}
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)] md:text-base">
          {step.description}
        </p>
      </div>

      {/* Espace miroir pour aligner la version desktop */}
      <div className="hidden flex-1 md:block" aria-hidden="true" />
    </motion.div>
  );
}
