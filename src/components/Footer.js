import { site, nav } from '@/lib/site';

/**
 * FOOTER — version éditoriale avec grand nom de marque en bas.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[var(--border)] bg-[var(--bg-soft)] pt-16 md:pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Bloc principal */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Marque */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--fg)]" />
              <span className="font-display text-2xl">{site.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              {site.tagline}. Petits travaux, montage de meubles et bricolage à domicile dans {site.area}.
            </p>
          </div>

          {/* Liens de navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-sm text-[var(--fg-soft)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact rapide */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="link-underline text-[var(--fg-soft)]"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline text-[var(--fg-soft)]"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-[var(--fg-soft)]"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Ligne de bas */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <span>
            © {year} {site.name}. Tous droits réservés.
          </span>
          <span>
            Artisan à {site.city} · SIRET disponible sur demande
          </span>
        </div>
      </div>

      {/* Grand nom de marque décoratif en bas (style éditorial) */}
      <div className="mt-12 select-none overflow-hidden">
        <div className="relative -mb-4 flex justify-center">
          <span className="font-display text-[20vw] font-light leading-[0.85] tracking-tightest text-[var(--fg)] opacity-[0.06] md:opacity-[0.08]">
            {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
