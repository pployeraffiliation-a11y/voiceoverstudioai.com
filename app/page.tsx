import Link from 'next/link';
import type { Metadata } from 'next';
import { HomeIntro, STUDIO_HERO } from '@/components/HomeIntro';
import { getAllDocMetas } from '@/lib/content';
import type { Lang } from '@/lib/site';
import {
  adsPath,
  alternativesPath,
  apiPath,
  aboutPath,
  blogIndexPath,
  contactPath,
  dubbingPath,
  elearningPath,
  guidePath,
  homePath,
  klingAlternativesPath,
  klingGuidePath,
  klingI2VPath,
  klingPricingPath,
  klingReviewPath,
  klingT2VPath,
  klingYoutubePath,
  methodologyPath,
  pictoryAvisPath,
  pictoryCreditsPath,
  pictoryPricingPath,
  pictoryYoutubePath,
  podcastsPath,
  playbookPath,
  pricingPath,
  projectsPath,
  promptsPath,
  SITE,
  sourcesPath,
  UI_TRANSLATIONS,
  youtubePath,
} from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const languages = { ...Object.fromEntries(SITE.supportedLangs.map((l) => [l, homePath(l)])), 'x-default': '/' };
  const ogImage = STUDIO_HERO;
  const title = `${SITE.brandName} — AI voice, video and Kling AI guides`;
  const description =
    'Practical AI workflows for ElevenLabs voiceovers, Kling AI video generation and Pictory AI: pricing, prompts, dubbing, YouTube, captions and credits.';

  return {
    title,
    description,
    alternates: { canonical: homePath('en'), languages },
    openGraph: {
      type: 'website',
      title,
      description,
      url: homePath('en'),
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function HomePage() {
  const lang: Lang = 'en';
  const t = UI_TRANSLATIONS[lang];
  const metas = await getAllDocMetas();
  const pages = metas.filter((m) => (m.lang ?? 'en') === lang).sort((a, b) => a.routePath.localeCompare(b.routePath));

  const pinned = [
    guidePath(lang),
    blogIndexPath(lang),
    playbookPath(lang),
    pricingPath(lang),
    promptsPath(lang),
    dubbingPath(lang),
    alternativesPath(lang),
    projectsPath(lang),
    apiPath(lang),
    youtubePath(lang),
    podcastsPath(lang),
    elearningPath(lang),
    adsPath(lang),
    pictoryAvisPath(lang),
    pictoryPricingPath(lang),
    pictoryYoutubePath(lang),
    pictoryCreditsPath(lang),
    klingGuidePath(lang),
    klingReviewPath(lang),
    klingPricingPath(lang),
    klingT2VPath(lang),
    klingYoutubePath(lang),
    klingI2VPath(lang),
    klingAlternativesPath(lang),
    aboutPath(lang),
    methodologyPath(lang),
    sourcesPath(lang),
    contactPath(lang),
  ].map((p) => p.replace(/\/+$/, ''));

  const otherItems = pages.filter((m) => !pinned.includes(m.routePath.replace(/\/+$/, '')));

  return (
    <div className="studio-home">
      <HomeIntro lang={lang} />

      <div className="studio-directory">

        <section className="card" aria-label="ElevenLabs cluster">
          <h2>ElevenLabs cluster</h2>
          <ul className="list">
            <li>
              <Link href={pricingPath(lang)}>Pricing</Link>
              <div className="muted">Choose the right plan for your workflow instead of buying volume blindly.</div>
            </li>
            <li>
              <Link href={promptsPath(lang)}>Prompts</Link>
              <div className="muted">Prompt patterns, glossary habits and anchor-line checks for stable direction.</div>
            </li>
            <li>
              <Link href={dubbingPath(lang)}>Dubbing workflow</Link>
              <div className="muted">Subtitle prep, first-minute review and multilingual QA.</div>
            </li>
            <li>
              <Link href={alternativesPath(lang)}>Alternatives</Link>
              <div className="muted">Compare other workflow models before you replace the stack.</div>
            </li>
            <li>
              <Link href={projectsPath(lang)}>Projects</Link>
              <div className="muted">Structure long-form production with reviewable blocks and cleaner approvals.</div>
            </li>
            <li>
              <Link href={apiPath(lang)}>API</Link>
              <div className="muted">Use batch or streaming with less drift and clearer operational rules.</div>
            </li>
          </ul>
        </section>

        <section className="card" aria-label="Use cases cluster">
          <h2>Use cases</h2>
          <ul className="list">
            <li>
              <Link href={youtubePath(lang)}>YouTube</Link>
              <div className="muted">Voiceover, Shorts, dubbing and final QA for video publishing.</div>
            </li>
            <li>
              <Link href={podcastsPath(lang)}>Podcasts</Link>
              <div className="muted">Recurring segments, sponsor reads and listener-safe review habits.</div>
            </li>
            <li>
              <Link href={elearningPath(lang)}>E-learning</Link>
              <div className="muted">Modular lessons, glossary control and scalable multilingual delivery.</div>
            </li>
            <li>
              <Link href={adsPath(lang)}>Ads</Link>
              <div className="muted">Creative variants, hook testing and brand-safe approval loops.</div>
            </li>
          </ul>
        </section>

        <section className="card" aria-label="Kling AI cluster">
          <h2>Kling AI cluster</h2>
          <ul className="list">
            <li>
              <Link href={klingGuidePath(lang)}>Kling AI guide</Link>
              <div className="muted">Pillar page for Kling AI: text-to-video, image-to-video, camera control and demos.</div>
            </li>
            <li>
              <Link href={klingReviewPath(lang)}>Kling AI review</Link>
              <div className="muted">Full test: motion quality, camera control, image-to-video, pricing and workflow.</div>
            </li>
            <li>
              <Link href={klingPricingPath(lang)}>Kling AI pricing</Link>
              <div className="muted">Credit system, plans, per-second costs and what each resolution actually costs.</div>
            </li>
            <li>
              <Link href={klingT2VPath(lang)}>Kling AI text-to-video</Link>
              <div className="muted">Prompt structure, camera direction and multi-shot for cinematic clips.</div>
            </li>
            <li>
              <Link href={klingYoutubePath(lang)}>Kling AI for YouTube</Link>
              <div className="muted">B-roll, hooks, Shorts and channel workflows with Kling-generated video.</div>
            </li>
            <li>
              <Link href={klingI2VPath(lang)}>Kling AI image-to-video</Link>
              <div className="muted">Animate product shots, portraits and AI art with motion hints and style consistency.</div>
            </li>
            <li>
              <Link href={klingAlternativesPath(lang)}>Kling AI alternatives</Link>
              <div className="muted">When to compare other AI video tools and how to choose for your workflow.</div>
            </li>
          </ul>
        </section>

        <section className="card" aria-label="Pictory AI cluster">
          <h2>Pictory AI cluster</h2>
          <ul className="list">
            <li>
              <Link href={pictoryAvisPath(lang)}>Pictory AI review</Link>
              <div className="muted">Full test: text-to-video, captions, avatars, AI voices, limits and workflow.</div>
            </li>
            <li>
              <Link href={pictoryPricingPath(lang)}>Pictory AI pricing</Link>
              <div className="muted">Compare Starter, Professional, Team, video minutes, brand kits and AI Credits.</div>
            </li>
            <li>
              <Link href={pictoryYoutubePath(lang)}>Pictory AI for YouTube</Link>
              <div className="muted">Turn scripts, articles and long videos into YouTube videos, Shorts and captions.</div>
            </li>
            <li>
              <Link href={pictoryCreditsPath(lang)}>Pictory AI Credits</Link>
              <div className="muted">Understand generative usage for images, video, avatars and add-on packs.</div>
            </li>
          </ul>
        </section>

        <section className="card" aria-label="Transparency">
          <h2>Transparency</h2>
          <ul className="list">
            <li>
              <Link href={aboutPath(lang)}>{t.about}</Link>
              <div className="muted">Affiliate disclosure, updates and editorial scope.</div>
            </li>
            <li>
              <Link href={methodologyPath(lang)}>{t.methodology}</Link>
              <div className="muted">How pages are reviewed, updated and checked.</div>
            </li>
            <li>
              <Link href={sourcesPath(lang)}>{t.sources}</Link>
              <div className="muted">Official sources and verification references.</div>
            </li>
            <li>
              <Link href={contactPath(lang)}>{t.contact}</Link>
              <div className="muted">Corrections, questions and partnership contact.</div>
            </li>
          </ul>
        </section>

        <section className="card" aria-label="All pages">
          <h2>All pages</h2>
          <ul className="list">
            {otherItems.map((p) => (
              <li key={p.routePath}>
                <Link href={p.routePath}>{p.title}</Link>
                <div className="muted">{p.description}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
