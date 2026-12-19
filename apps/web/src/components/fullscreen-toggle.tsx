'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { Locale } from '@/i18n/routing';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'math-field') {
    return true;
  }
  return target.isContentEditable || Boolean(target.closest('[contenteditable="true"]'));
}

export function FullscreenToggle({ locale }: { readonly locale: Locale }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isTr = locale === 'tr';

  const applyAttribute = useCallback((active: boolean) => {
    setIsFullscreen(active);
    if (active) {
      document.documentElement.setAttribute('data-fullscreen', 'true');
    } else {
      document.documentElement.removeAttribute('data-fullscreen');
    }
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const doc = document;
    const currentlyNative = Boolean(doc.fullscreenElement);

    if (currentlyNative) {
      try {
        await doc.exitFullscreen();
      } catch {
        // fallback below
      }
      applyAttribute(false);
      return;
    }

    if (doc.documentElement.getAttribute('data-fullscreen') === 'true') {
      applyAttribute(false);
      return;
    }

    if (typeof doc.documentElement.requestFullscreen === 'function') {
      try {
        await doc.documentElement.requestFullscreen();
        applyAttribute(true);
        return;
      } catch {
        // Headless or restricted iframe fallback: still expand layout to full viewport
      }
    }
    applyAttribute(true);
  }, [applyAttribute]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      applyAttribute(active);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (
        event.key === 'Escape' &&
        !document.fullscreenElement &&
        document.documentElement.getAttribute('data-fullscreen') === 'true'
      ) {
        applyAttribute(false);
        return;
      }

      if (event.key.toLowerCase() === 'f' && !isEditableTarget(event.target)) {
        event.preventDefault();
        void toggleFullscreen();
      }
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [applyAttribute, toggleFullscreen]);

  const label = isTr
    ? isFullscreen
      ? 'Tam Ekrandan Çık (F)'
      : 'Tam Ekran (F)'
    : isFullscreen
      ? 'Exit Fullscreen (F)'
      : 'Fullscreen (F)';

  return (
    <button
      type="button"
      data-testid="fullscreen-toggle"
      aria-pressed={isFullscreen}
      title={label}
      onClick={() => void toggleFullscreen()}
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/95 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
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
        {isFullscreen ? (
          <>
            <polyline points="4 14 10 14 10 20" />
            <polyline points="20 10 14 10 14 4" />
            <line x1="14" y1="10" x2="21" y2="3" />
            <line x1="3" y1="21" x2="10" y2="14" />
          </>
        ) : (
          <>
            <polyline points="15 3 21 3 21 9" />
            <polyline points="9 21 3 21 3 15" />
            <line x1="21" y1="3" x2="14" y2="10" />
            <line x1="3" y1="21" x2="10" y2="14" />
          </>
        )}
      </svg>
      <span>{label}</span>
    </button>
  );
}
