import { marqueeItems } from '@/lib/site';

/**
 * Bandeau défilant infini avec la liste des services.
 * Technique : on duplique la liste et on anime translateX(-50%) en boucle.
 * Pause au survol grâce à .marquee-pause:hover dans globals.css.
 */
export default function Marquee() {
  // On duplique pour créer une boucle visuelle sans saut
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-hidden="true"
      className="marquee-pause relative border-y border-[var(--border)] py-6 overflow-hidden"
    >
      <div className="marquee-track gap-12 whitespace-nowrap">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-12 font-display text-2xl md:text-3xl lg:text-4xl"
          >
            <span className="font-light tracking-tight">{item}</span>
            <span className="text-[var(--muted)]">✦</span>
          </div>
        ))}
      </div>

      {/* Gradient de fondu sur les côtés pour un effet plus doux */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent" />
    </section>
  );
}
