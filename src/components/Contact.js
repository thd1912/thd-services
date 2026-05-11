'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, ArrowRight, Clock } from 'lucide-react';
import { contact, site } from '@/lib/site';

/**
 * Section CONTACT — coordonnées directes + formulaire.
 * Formulaire en "mailto" par défaut. Pour un vrai envoi serveur,
 * voir le README (Formspree, route API, etc.).
 */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Demande de devis — ${form.name}`);
    const body = encodeURIComponent(
      `Bonjour,\n\n${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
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
            <span className="section-number">— 07 / Contact</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 md:col-span-9 md:mt-0"
          >
            <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tightest md:text-6xl">
              Un projet ?<br />
              <span className="italic text-[var(--muted)]">Parlons-en.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)]">
              {contact.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Contenu — coordonnées + formulaire */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-12">
          {/* Colonne gauche — moyens de contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7 }}
            className="space-y-1"
          >
            <ContactLink
              icon={Phone}
              label="Téléphone"
              value={site.phoneDisplay}
              href={`tel:${site.phone}`}
            />
            <ContactLink
              icon={MessageCircle}
              label="WhatsApp"
              value="Discuter sur WhatsApp"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
            />
            <ContactLink
              icon={Mail}
              label="Email"
              value={site.email}
              href={`mailto:${site.email}`}
            />

            {/* Horaires */}
            <div className="border-t border-[var(--border)] pt-8 mt-8">
              <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
                <Clock size={14} strokeWidth={1.5} />
                <span>{contact.hours}</span>
              </div>
            </div>

            {/* Zone d'intervention — placeholder pour Google Maps */}
            <div className="mt-8 overflow-hidden rounded-lg border border-[var(--border)]">
              {/* Pour intégrer Google Maps : voir le README */}
              <div className="relative h-64 bg-[var(--bg-soft)]">
                <svg
                  viewBox="0 0 400 250"
                  className="absolute inset-0 h-full w-full opacity-30"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="400" height="250" fill="url(#grid)" />
                  <circle cx="200" cy="125" r="6" fill="currentColor" />
                  <circle cx="200" cy="125" r="20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                  <circle cx="200" cy="125" r="50" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.25" />
                </svg>
                <div className="relative flex h-full flex-col items-center justify-center text-center">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                    Zone d&apos;intervention
                  </span>
                  <span className="mt-2 font-display text-2xl">{site.area}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Colonne droite — formulaire */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            onSubmit={onSubmit}
            className="space-y-8"
          >
            <div>
              <label htmlFor="name" className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
                Votre nom
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={onChange}
                placeholder="Marie Dupont"
                className="field-input"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={onChange}
                placeholder="marie@exemple.fr"
                className="field-input"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
                Votre projet
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={form.message}
                onChange={onChange}
                placeholder="Montage d'une bibliothèque IKEA + fixation TV au mur..."
                className="field-input resize-none"
              />
            </div>

            <button type="submit" className="btn-primary">
              {sent ? 'Message envoyé' : 'Envoyer'}
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>

            <p className="text-xs text-[var(--muted)]">
              Vos informations restent confidentielles. Réponse sous 24h.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon: Icon, label, value, href, target }) {
  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className="group flex items-center justify-between border-t border-[var(--border)] py-6 transition-all hover:bg-[var(--bg-soft)] hover:px-4 -mx-0 hover:-mx-4 rounded"
    >
      <div className="flex items-center gap-4">
        <Icon size={18} strokeWidth={1.5} className="text-[var(--muted)]" />
        <div>
          <div className="text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
            {label}
          </div>
          <div className="mt-1 font-display text-lg">
            {value}
          </div>
        </div>
      </div>
      <ArrowRight
        size={18}
        strokeWidth={1.5}
        className="transition-transform duration-500 group-hover:translate-x-1"
      />
    </a>
  );
}
