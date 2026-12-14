'use client';

import { useTheme } from 'next-themes';

import { useResolvedTheme, type ResolvedTheme } from '@/components/providers';
import { MoonIcon, SunIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

const NEXT: Record<ResolvedTheme, ResolvedTheme> = {
  dark: 'light',
  light: 'dark',
};

const LABEL: Record<ResolvedTheme, string> = {
  dark: 'Cambiar a tema oscuro',
  light: 'Cambiar a tema claro',
};

/** One click flips the theme on screen. System is skipped: it often looks identical and felt like a double click. */
export function ThemeToggle({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  const { setTheme } = useTheme();
  const appearance = useResolvedTheme();
  const next = NEXT[appearance];

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={LABEL[next]}
      title={LABEL[next]}
      className={cn(
        'flex size-7 items-center justify-center rounded-full text-foreground/40 transition-colors hover:text-foreground focus-visible:text-foreground',
        className,
      )}
    >
      <SunIcon className={cn('theme-dark-only size-4', iconClassName)} />
      <MoonIcon className={cn('theme-light-only size-4', iconClassName)} />
    </button>
  );
}
