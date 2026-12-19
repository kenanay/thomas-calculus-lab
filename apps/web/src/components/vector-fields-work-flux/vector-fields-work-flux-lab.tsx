'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { VectorFieldsWorkFluxStudio } from './vector-fields-work-flux-studio';
import { VectorFieldsWorkFluxLesson } from './vector-fields-work-flux-lesson';
import { VectorFieldsWorkFluxAiBridgeCard } from './vector-fields-work-flux-ai-bridge-card';
import { VectorFieldsWorkFluxCodeTabs } from './vector-fields-work-flux-code-tabs';
import { Optional3DScenePanel } from '@/components/webgl/optional-3d-scene-panel';

export function VectorFieldsWorkFluxLab() {
  const t = useTranslations('VectorFieldsWorkFluxLab');
  const locale = useLocale() === 'en' ? 'en' : 'tr';

  const homeHref = locale === 'en' ? '/en' : '/tr';
  const prevHref =
    locale === 'en'
      ? '/en/topics/line-integrals'
      : '/tr/konular/egrisel-integraller';
  const nextHref =
    locale === 'en'
      ? '/en/topics/path-independence-and-potential-functions'
      : '/tr/konular/yoldan-bagimsizlik-ve-potansiyel-fonksiyonlar';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="function-lab-container mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8"
    >
      <header className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-emerald-950 to-indigo-950 p-8 text-white shadow-sm">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-300"
        >
          <Link href={homeHref} className="hover:text-white hover:underline">
            {t('breadcrumbHome')}
          </Link>
          <span>/</span>
          <span className="text-amber-300">{t('chapterBadge')}</span>
        </nav>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-200">
            {t('sectionCode')}
          </span>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
            {t('sourceBadge')}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {t('title')}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
          {t('lead')}
        </p>
      </header>

      <VectorFieldsWorkFluxStudio />

      <Optional3DScenePanel
        sceneFile="scene-flux-tube.glb"
        locale={locale}
        title={
          locale === 'tr'
            ? '3B Vektör Alanı Dolaşım ve Akı Tüpü (scene-flux-tube.glb)'
            : '3D Vector Field Circulation & Flux Tube (scene-flux-tube.glb)'
        }
        caption={
          locale === 'tr'
            ? 'Kapalı 3B akış çizgisi boyunca sarılmış akı tüpü ve dışa bakan yüzey normalleri (glTF 2.0)'
            : 'Closed 3D streamline flux tube with analytical outward unit normals (glTF 2.0)'
        }
      />

      <VectorFieldsWorkFluxLesson />

      <VectorFieldsWorkFluxAiBridgeCard />

      <VectorFieldsWorkFluxCodeTabs />

      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-xs text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <div>
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {t('footer.attribution')}
          </p>
          <p className="mt-0.5">{t('footer.privacyNote')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={prevHref}
            className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
          >
            ← {t('footer.prevTopic')}
          </Link>
          <Link
            href={nextHref}
            className="font-semibold text-teal-800 hover:underline dark:text-teal-300"
          >
            {t('footer.nextTopic')} →
          </Link>
          <Link
            href={homeHref}
            className="font-semibold text-emerald-800 hover:underline dark:text-emerald-300"
          >
            {t('footer.backToCurriculum')} →
          </Link>
        </div>
      </footer>
    </main>
  );
}
