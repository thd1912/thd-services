'use client';

import { motion } from 'framer-motion';
import { about } from '@/lib/site';

/**
 * Section À PROPOS — texte de présentation + valeurs numérotées.
 */
export default function About() {
  return (
    <section
      id="apropos"
      className="relative border-t border-[var(--border)] bg-[var(--bg-soft)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="md:grid md:grid-cols-12 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7 }}
            className="md:col-span-3"
          >
            <span className="section-number">— 05 / À propos</span>
          </motion.div>

          <div className="mt-6 md:col-span-9 md:mt-0">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl font-light leading-[1.05] tracking-tightest md:text-6xl"
            >
              Un artisan,<br />
              <span className="italic text-[var(--muted)]">pas une grande enseigne.</span>
            </motion.h2>

            {/* Paragraphes */}
            <div className="mt-12 max-w-2xl space-y-6">
              {about.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
                  className="text-base leading-relaxed text-[var(--fg-soft)] md:text-lg"
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* Valeurs numérotées */}
        <div className="mt-20 grid grid-cols-1 gap-px border-t border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((value, i) => (
            <motion.div
              key={value.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[var(--bg-soft)] p-8"
            >
              <span className="font-display text-3xl font-light text-[var(--muted)]">
                {value.number}
              </span>
              <h3 className="mt-4 font-display text-xl font-medium">
                {value.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {value.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
