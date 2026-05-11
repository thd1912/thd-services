'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faq } from '@/lib/site';

/**
 * Section FAQ — accordéon avec animation fluide hauteur + opacité.
 * Un seul item ouvert à la fois.
 */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // Premier ouvert par défaut

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      id="faq"
      className="relative border-t border-[var(--border)] py-24 md:py-32"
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
            <span className="section-number">— 06 / FAQ</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 md:col-span-9 md:mt-0"
          >
            <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tightest md:text-6xl">
              Questions<br />
              <span className="italic text-[var(--muted)]">fréquentes.</span>
            </h2>
          </motion.div>
        </div>

        {/* Liste FAQ */}
        <div className="mx-auto max-w-4xl">
          <div className="border-t border-[var(--border)]">
            {faq.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.05,
                }}
                className="faq-item"
                data-open={openIndex === i}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className="faq-trigger group"
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">
                    <Plus size={14} strokeWidth={1.5} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transition: {
                          height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                          opacity: { duration: 0.3, delay: 0.1 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                          opacity: { duration: 0.15 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 max-w-2xl text-[var(--muted)] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA en bas */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-col items-center gap-4 text-center"
          >
            <p className="text-[var(--muted)]">
              Une autre question ? N&apos;hésitez pas à me contacter directement.
            </p>
            <a href="#contact" className="btn-secondary">
              Poser ma question
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
