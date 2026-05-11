'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '@/lib/site';

/**
 * Section TÉMOIGNAGES — grille éditoriale.
 * Les témoignages "highlight: true" sont affichés en plus grand format.
 * Layout asymétrique pour casser la régularité d'un carousel classique.
 */
export default function Testimonials() {
  return (
    <section
      id="temoignages"
      className="relative border-t border-[var(--border)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* En-tête */}
        <div className="mb-16 md:mb-24 md:grid md:grid-cols-12 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7 }}
            className="md:col-span-3"
          >
            <span className="section-number">— 03 / Témoignages</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 md:col-span-9 md:mt-0"
          >
            <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tightest md:text-6xl">
              Ce qu&apos;en disent<br />
              <span className="italic text-[var(--muted)]">mes clients.</span>
            </h2>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} className="text-[var(--fg)]" />
                ))}
              </div>
              <span className="text-sm text-[var(--muted)]">
                4.9 / 5 sur 150+ interventions
              </span>
            </div>
          </motion.div>
        </div>

        {/* Grille éditoriale — 12 colonnes avec des col-span variables */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard
              key={i}
              testimonial={testimonial}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, index }) {
  const isHighlight = testimonial.highlight;

  // Largeur de la carte selon highlight ou non, pour créer un effet de magazine
  // Logique : highlight = 7 colonnes, normal = 5 colonnes, on alterne les positions
  const colSpan = isHighlight ? 'md:col-span-7' : 'md:col-span-5';

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`testimonial-card rounded-lg p-8 md:p-10 ${colSpan} ${
        isHighlight ? 'md:p-12' : ''
      }`}
    >
      {/* Guillemet décoratif */}
      <span className="quote-mark" aria-hidden="true">&ldquo;</span>

      {/* Étoiles */}
      <div className="mt-2 flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            size={14}
            fill="currentColor"
            strokeWidth={0}
            className="text-[var(--fg)]"
          />
        ))}
      </div>

      {/* Citation */}
      <blockquote
        className={`mt-4 font-display font-light leading-snug tracking-tight ${
          isHighlight ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'
        }`}
      >
        {testimonial.quote}
      </blockquote>

      {/* Auteur */}
      <footer className="mt-8 flex items-end justify-between border-t border-[var(--border)] pt-6">
        <div>
          <div className="font-medium tracking-tight">{testimonial.name}</div>
          <div className="text-xs text-[var(--muted)]">{testimonial.location}</div>
        </div>
        <div className="text-right text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
          {testimonial.service}
        </div>
      </footer>
    </motion.article>
  );
}
