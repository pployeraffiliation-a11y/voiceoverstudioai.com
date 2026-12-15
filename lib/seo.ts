import type { Metadata } from 'next';
import type { DocMeta } from '@/lib/content';

export function parseRobots(robots: string | undefined): Metadata['robots'] | undefined {
  if (!robots) return undefined;
  const r = robots.toLowerCase();
  return {
    index: !r.includes('noindex'),
    follow: !r.includes('nofollow'),
  };
}

export function buildAlternates(meta: DocMeta, all: DocMeta[]): Metadata['alternates'] {
  const canonical = meta.canonical ?? meta.routePath;

  if (!meta.translationKey) {
    return { canonical };
  }

  const languages: Record<string, string> = {};
  let configuredDefault: string | undefined;
  for (const m of all) {
    if (m.translationKey !== meta.translationKey) continue;
    if (!m.lang) continue;
    languages[m.lang] = m.canonical ?? m.routePath;
    configuredDefault ??= m.hreflangXDefault;
  }

  const knownDefault = configuredDefault && Object.values(languages).includes(configuredDefault)
    ? configuredDefault
    : undefined;
  const fallback = languages.en ?? knownDefault;
  if (fallback && !languages['x-default']) {
    languages['x-default'] = fallback;
  }

  return {
    canonical,
    languages: Object.keys(languages).length ? languages : undefined,
  };
}

export function getOpenGraphType(meta: DocMeta): 'website' | 'article' {
  if (!meta.translationKey) return 'website';
  if (meta.translationKey === 'home') return 'website';
  if (meta.translationKey === 'blog_index') return 'website';
  return 'article';
}

export function getOpenGraphImage(meta: DocMeta): string {
  if (!meta.translationKey) return '/assets/images/capture-hero.png';
  if (meta.translationKey === 'home') return '/assets/images/capture-hero.png';
  if (meta.translationKey === 'blog_index' || meta.translationKey === 'ai_voiceover_2026') {
    return '/assets/images/capture-dashboard.png';
  }
  if (meta.translationKey?.startsWith('pictory_ai_')) {
    return '/assets/images/pictory-ai-video-2-0-1200.png';
  }
  return '/assets/images/voiceoverstudioai-logo.png';
}
