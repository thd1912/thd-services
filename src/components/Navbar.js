'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { site, nav } from '@/lib/site';
import ThemeToggle from './ThemeToggle';

/**
 * Navbar fixe avec :
 *  - Effet de fond floutée au défilement
 *  - Menu mobile plein écran avec animations en cascade
 *  - Toggle thème clair/sombre
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          {/* Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2"
            aria-label={`${site.name} - retour en haut`}
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--fg)] transition-transform duration-500 group-hover:scale-150" />
            <span className="font-display text-lg font-medium tracking-tight">
              {site.name}
            </span>
          </a>

          {/* Liens — desktop */}
          <ul className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="link-underline text-sm text-[var(--fg-soft)] transition-colors hover:text-[var(--fg)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden btn-primary md:inline-flex"
              style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
            >
              Devis gratuit
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] lg:hidden"
            >
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[var(--bg)] lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-4">
              <span className="font-display text-lg">{site.name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)]"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <nav className="px-6 pt-8">
              <ul className="space-y-4">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 + 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block font-display text-4xl tracking-tight"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-12 border-t border-[var(--border)] pt-8"
              >
                <a href={`tel:${site.phone}`} className="block text-sm text-[var(--muted)]">
                  {site.phoneDisplay}
                </a>
                <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-[var(--muted)]">
                  {site.email}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
