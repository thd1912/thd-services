'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

/**
 * Bouton qui bascule entre le mode clair et le mode sombre.
 * Affiche un état neutre tant que le thème n'est pas chargé (évite l'hydration mismatch).
 */
export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)] transition-all duration-300 hover:border-[var(--fg)]"
    >
      {/* On garde la taille fixe pour éviter le décalage de layout */}
      <span className="sr-only">Changer de thème</span>
      {mounted && (
        isDark
          ? <Sun size={16} strokeWidth={1.5} />
          : <Moon size={16} strokeWidth={1.5} />
      )}
    </button>
  );
}
