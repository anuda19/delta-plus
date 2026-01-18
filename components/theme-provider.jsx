'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';

/**
 * Theme Provider component that wraps the app with theme context
 * Enables dark/light mode switching
 */
export function ThemeProvider({ children, ...props }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
