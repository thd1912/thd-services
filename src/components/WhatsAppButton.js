'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { site } from '@/lib/site';

/**
 * Bouton flottant WhatsApp en bas à droite.
 * - Apparaît après un petit défilement pour éviter d'encombrer le hero
 * - Animation pulsante discrète pour attirer l'attention sans agacer
 */
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className={`fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--fg)] text-[var(--bg)] shadow-lg transition-all duration-500 hover:scale-110 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      {/* Effet d'onde concentrique discret */}
      <span className="absolute inset-0 -z-10 rounded-full bg-[var(--fg)] opacity-30 animate-ping" style={{ animationDuration: '2.5s' }} />
      <MessageCircle size={22} strokeWidth={1.5} />
    </a>
  );
}
