'use client';

import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { pricingApproach } from '@/lib/site';

/**
 * Section TARIFS — version transparente sans prix fixes.
 *
 * Plutôt que d'afficher des forfaits rigides, on présente 3 principes
 * clairs qui rassurent le client : devis gratuit, prix sur mesure,
 * aucune surprise. Plus honnête pour un artisan dont chaque mission
 * est différente.
 */
export default function Pricing() {
  return (
    <section
      id="tarifs"
      className="relative border-t border-[var(--border)] bg-[var(--bg-soft)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* En-tête */}
        <div className="mb-16 md:mb-20 md:grid md:grid-cols-12 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7 }}
            className="md:col-span-3"
          >
            <span className="section-number">— 04 / {pricingApproach.eyebrow}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 md:col-span-9 md:mt-0"
          >
            <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tightest md:text-6xl">
              Chaque mission<br />
              <span className="italic text-[var(--muted)]">est unique.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
              {pricingApproach.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Les 3 principes */}
        <div className="grid grid-cols-1 gap-px bg-[var(--border)] md:grid-cols-3">
          {pricingApproach.principles.map((principle, i) => {
            const Icon = Icons[principle.icon] || Icons.Check;
            return (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative overflow-hidden bg-[var(--bg-soft)] p-10 md:p-12"
              >
                {/* Numéro discret en arrière-plan */}
                <span className="absolute right-6 top-6 font-display text-5xl font-light text-[var(--border-strong)] opacity-40 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Icône */}
                <Icon
                  size={32}
                  strokeWidth={1.25}
                  className="mb-8 text-[var(--fg)] transition-transform duration-500 group-hover:-translate-y-1"
                />

                {/* Titre */}
                <h3 className="mb-4 font-display text-2xl font-medium tracking-tight md:text-3xl">
                  {principle.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-[var(--muted)] md:text-base">
                  {principle.description}
                </p>

                {/* Ligne décorative qui s'étire au hover */}
                <span className="absolute bottom-0 left-10 right-10 h-px origin-left scale-x-0 bg-[var(--fg)] transition-transform duration-700 group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>

        {/* Bande indicative discrète + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -40px 0px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 flex flex-col items-start justify-between gap-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-8 md:flex-row md:items-center md:p-10"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
            <span className="font-display italic text-[var(--fg)]">À titre indicatif :</span>{' '}
            {pricingApproach.hint.replace('À titre indicatif, ', '')}
          </p>
          <a
            href={pricingApproach.cta.href}
            className="btn-primary flex-shrink-0"
          >
            {pricingApproach.cta.label}
            <Icons.ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
