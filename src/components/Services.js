'use client';

import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '@/lib/site';

/**
 * Section SERVICES — grille avec effet hover progressif.
 * Au survol d'une carte, un fond noir glisse depuis le bas et inverse les couleurs.
 */
export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* En-tête éditorial */}
        <div className="mb-16 md:mb-24 md:grid md:grid-cols-12 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7 }}
            className="md:col-span-3"
          >
            <span className="section-number">— 01 / Services</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 md:col-span-9 md:mt-0"
          >
            <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tightest md:text-6xl">
              Ce que je fais,<br />
              <span className="italic text-[var(--muted)]">avec soin.</span>
            </h2>
          </motion.div>
        </div>

        {/* Grille de services */}
        <div className="grid grid-cols-1 gap-px bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = Icons[service.icon] || Icons.Wrench;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{
                  duration: 0.6,
                  delay: (i % 4) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative overflow-hidden bg-[var(--bg)] p-8"
              >
                {/* Overlay noir qui monte au hover */}
                <div className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--fg)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />

                <div className="relative">
                  {/* Numéro */}
                  <span className="absolute right-0 top-0 text-xs tabular-nums text-[var(--muted)] transition-colors duration-500 group-hover:text-[var(--bg)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Icône */}
                  <Icon
                    size={28}
                    strokeWidth={1.25}
                    className="mb-8 text-[var(--fg)] transition-all duration-500 group-hover:-translate-y-1 group-hover:text-[var(--bg)]"
                  />

                  {/* Titre */}
                  <h3 className="mb-3 font-display text-2xl font-medium tracking-tight transition-colors duration-500 group-hover:text-[var(--bg)]">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-[var(--muted)] transition-colors duration-500 group-hover:text-[var(--bg)]/70">
                    {service.description}
                  </p>

                  {/* Flèche qui apparaît au hover */}
                  <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.15em] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 translate-y-2 text-[var(--bg)]">
                    En savoir plus
                    <Icons.ArrowRight size={12} strokeWidth={1.5} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
