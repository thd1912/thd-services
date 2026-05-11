'use client';

import { useEffect, useRef } from 'react';

/**
 * Composant utilitaire qui révèle son contenu en fondu quand il entre
 * dans le viewport. Utilise IntersectionObserver (natif, performant).
 *
 * Props :
 *  - delay  : index du délai en cascade (0 à 5)
 *  - as     : tag HTML à utiliser (default: div)
 */
export default function RevealOnScroll({ children, delay = 0, as: Tag = 'div', className = '', ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay > 0 ? `reveal-delay-${delay}` : '';

  return (
    <Tag ref={ref} className={`reveal ${delayClass} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
