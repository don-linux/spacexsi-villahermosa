'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { useEffect, useSyncExternalStore, type ReactNode } from 'react';

export type ResolvedTheme = 'dark' | 'light';

const THEME_COLOR: Record<ResolvedTheme, string> = {
  dark: '#0a0a0a',
  light: '#ffffff',
};

const themeListeners = new Set<() => void>();
let themeClassObserver: MutationObserver | null = null;

/** One observer for every useResolvedTheme() call. Each call used to watch <html> on its own. */
function subscribeClass(onStoreChange: () => void) {
  themeListeners.add(onStoreChange);

  if (!themeClassObserver) {
    themeClassObserver = new MutationObserver(() => {
      for (const listener of [...themeListeners]) listener();
    });
    themeClassObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  return () => {
    themeListeners.delete(onStoreChange);
    if (themeListeners.size === 0 && themeClassObserver) {
      themeClassObserver.disconnect();
      themeClassObserver = null;
    }
  };
}

function classTheme(): ResolvedTheme {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

/** The theme on screen. The server renders dark; next-themes sets the class before paint. */
export function useResolvedTheme(): ResolvedTheme {
  return useSyncExternalStore(subscribeClass, classTheme, () => 'dark');
}

function ThemeColor() {
  const theme = useResolvedTheme();

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    const next = THEME_COLOR[theme];
    if (meta?.getAttribute('content') === next) return;
    meta?.setAttribute('content', next);
  }, [theme]);

  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem storageKey="theme">
      <ThemeColor />
      {children}
    </NextThemesProvider>
  );
}
