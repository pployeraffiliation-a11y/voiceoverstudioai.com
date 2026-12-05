import Image from 'next/image';
import Link from 'next/link';
import { blogIndexPath, guidePath, klingGuidePath, pictoryAvisPath, playbookPath, type Lang } from '@/lib/site';

export const STUDIO_HERO = '/assets/images/studio-hero.webp';

const copy = {
  en: {
    title: 'AI voiceover, dubbing & video',
    description: 'Practical guides for producing voiceovers, localizing recordings and creating videos with ElevenLabs, Kling AI and Pictory.',
    start: 'Start with voiceover',
    blog: 'Explore the guides',
    tools: 'Choose a tool',
    eleven: 'Voiceover, dubbing and speech API',
    kling: 'Video from text and images',
    pictory: 'Video editing, captions and Shorts',
  },
  fr: {
    title: 'Voix off, doublage et vidéo IA',
    description: 'Des guides pratiques pour créer une voix off, doubler vos contenus et produire des vidéos avec ElevenLabs, Kling AI et Pictory.',
    start: 'Créer une voix off',
    blog: 'Parcourir les guides',
    tools: 'Choisir un outil',
    eleven: 'Voix off, doublage et API vocale',
    kling: 'Vidéo à partir de texte ou d’images',
    pictory: 'Montage, sous-titres et Shorts',
  },
  de: {
    title: 'KI-Stimmen, Dubbing und Video',
    description: 'Praxisleitfäden für Voiceover, mehrsprachige Inhalte und Videoproduktion mit ElevenLabs, Kling AI und Pictory.',
    start: 'Mit Voiceover starten',
    blog: 'Alle Leitfäden ansehen',
    tools: 'Tool auswählen',
    eleven: 'Voiceover, Dubbing und Sprach-API',
    kling: 'Video aus Text und Bildern',
    pictory: 'Videoschnitt, Untertitel und Shorts',
  },
  es: {
    title: 'Locución, doblaje y vídeo con IA',
    description: 'Guías prácticas para crear locuciones, doblar contenidos y producir vídeos con ElevenLabs, Kling AI y Pictory.',
    start: 'Empezar con una locución',
    blog: 'Explorar las guías',
    tools: 'Elige una herramienta',
    eleven: 'Locución, doblaje y API de voz',
    kling: 'Vídeo a partir de texto e imágenes',
    pictory: 'Edición, subtítulos y Shorts',
  },
};

export function HomeIntro({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const tools = [
    { name: 'ElevenLabs', description: t.eleven, href: guidePath(lang) },
    { name: 'Kling AI', description: t.kling, href: klingGuidePath(lang) },
    { name: 'Pictory', description: t.pictory, href: pictoryAvisPath(lang) },
  ];

  return (
    <>
      <section className="studio-hero">
        <Image alt="AI voiceover and video production studio" className="studio-hero-image" src={STUDIO_HERO} width={1152} height={768} sizes="(max-width: 720px) 100vw, 680px" preload />
        <div className="studio-hero-copy">
          <h1>{t.title}</h1>
          <p>{t.description}</p>
          <div className="studio-actions">
            <Link className="studio-primary" href={playbookPath(lang)}>{t.start} <span aria-hidden="true">→</span></Link>
            <Link className="studio-secondary" href={blogIndexPath(lang)}>{t.blog}</Link>
          </div>
        </div>
      </section>

      <section className="studio-tools">
        <h2>{t.tools}</h2>
        <ul className="studio-tools-list">
          {tools.map((tool) => (
            <li key={tool.name}>
              <Link className="studio-tool" href={tool.href}>
                <strong>{tool.name}</strong>
                <span>{tool.description}</span>
                <span className="studio-tool-arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
