'use client';

import { ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { hero, site } from '@/lib/site';

/**
 * Section HERO renforcée :
 *  - Eyebrow avec ligne décorative animée
 *  - Titre qui apparaît mot par mot (cascade)
 *  - Marqueurs italiques sur certains mots
 *  - Sous-titre décalé à droite (asymétrie volontaire)
 *  - Indicateur "scroll" en bas
 */
export default function Hero() {
  // Variants pour l'apparition séquentielle des mots du titre
  const wordVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.4 + i * 0.08,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-24"
    >
      {/* Filigrane décoratif en arrière-plan */}
      <div className="pointer-events-none absolute -right-12 top-0 hidden select-none font-display text-[20rem] font-light leading-none text-[var(--border)] lg:block">
        {site.shortName}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-12 origin-left bg-[var(--muted)]"
          />
          <MapPin size={12} strokeWidth={1.5} />
          <span>{hero.eyebrow}</span>
        </motion.div>

        {/* Titre — mots animés en cascade */}
        <h1 className="font-display text-5xl font-light leading-[1.02] tracking-tightest md:text-7xl lg:text-[8rem]">
          <div className="flex flex-wrap gap-x-4 md:gap-x-6 lg:gap-x-8">
            {hero.titleWords.map((word, i) => {
              const isItalic = word.startsWith('italic:');
              const content = isItalic ? word.replace('italic:', '') : word;
              return (
                <span key={i} className="overflow-hidden">
                  <motion.span
                    custom={i}
                    variants={wordVariants}
                    initial="hidden"
                    animate="visible"
                    className={`inline-block ${
                      isItalic ? 'italic text-[var(--muted)]' : ''
                    }`}
                  >
                    {content}
                  </motion.span>
                </span>
              );
            })}
          </div>
        </h1>

        {/* Sous-titre + CTA — décalé à droite pour rompre la grille */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8"
        >
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-lg leading-relaxed text-[var(--fg-soft)] md:text-xl">
              {hero.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-primary">
                {hero.ctaPrimary}
                <ArrowRight size={16} strokeWidth={1.5} />
              </a>
              <a href="#tarifs" className="btn-secondary">
                {hero.ctaSecondary}
              </a>
            </div>

            {/* Indicateurs de confiance */}
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--muted)]">
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--fg)]" />
                Devis sous 24h
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--fg)]" />
                Garantie 30 jours
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--fg)]" />
                {site.area}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Indicateur de défilement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-20 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-[var(--muted)] md:flex"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block h-6 w-px bg-[var(--muted)]"
          />
          Défiler pour découvrir
        </motion.div>
      </div>
    </section>
  );
}
