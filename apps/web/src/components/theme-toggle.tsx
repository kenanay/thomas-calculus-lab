'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { Locale } from '@/i18n/routing';

type ThemeMode = 'light' | 'dark';

export function ThemeToggle({ locale }: { readonly locale: Locale }) {
  // RAM-only state (stateless per privacy contract)
  const [theme, setTheme] = useState<ThemeMode>('light');
  const isTr = locale === 'tr';

  const applyTheme = useCallback((next: ThemeMode) => {
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = next;
    }
  }, []);

  useEffect(() => {
    if (!document.documentElement.hasAttribute('data-theme')) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }, [applyTheme, theme]);

  const isDark = theme === 'dark';
  const label = isTr
    ? isDark
      ? 'Aydınlık Mod'
      : 'Koyu Mod'
    : isDark
      ? 'Light Mode'
      : 'Dark Mode';

  return (
    <button
      type="button"
      data-testid="theme-toggle"
      aria-pressed={isDark}
      title={label}
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/95 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </>
        ) : (
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        )}
      </svg>
      <span>{label}</span>
    </button>
  );
}
