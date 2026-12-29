'use client';

import { useState } from 'react';

const labels = {
  fr: 'Lire la vidéo. Elle sera chargée depuis YouTube.',
  en: 'Play video. It will load from YouTube.',
  de: 'Video abspielen. Es wird von YouTube geladen.',
  es: 'Reproducir vídeo. Se cargará desde YouTube.',
};

type Props = {
  videoId: string;
  title: string;
  lang: keyof typeof labels;
  poster?: string;
};

export default function VideoAuClic({ videoId, title, lang, poster }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="media-card video-au-clic">
      {playing ? (
        <iframe
          ref={(player) => { player?.focus({ preventScroll: true }); }}
          title={title}
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          allow="autoplay; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          aria-label={`${labels[lang]} ${title}`}
          style={poster ? { backgroundImage: `url("${poster}")` } : undefined}
          onClick={() => setPlaying(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M8 5v14l11-7z" />
          </svg>
          <span>{labels[lang]}</span>
        </button>
      )}
    </div>
  );
}
