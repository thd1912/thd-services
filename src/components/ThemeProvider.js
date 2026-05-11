'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';

/**
 * Encapsule next-themes pour gérer le mode clair / sombre.
 * - attribute="class" ajoute la classe "dark" sur <html> en mode sombre.
 * - defaultTheme="system" respecte les préférences de l'utilisateur.
 */
export function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
    >
      {children}
    </NextThemesProvider>
  );
}
