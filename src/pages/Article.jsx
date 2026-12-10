import { useEffect, useRef, useState } from 'react';
import { articles } from '../data/articles';

const IconPlay = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M8 5.5v13a1 1 0 0 0 1.54.84l9.2-6.5a1 1 0 0 0 0-1.68l-9.2-6.5A1 1 0 0 0 8 5.5Z" />
  </svg>
);

const IconPause = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <rect x="6" y="4" width="4" height="16" rx="1.5" />
    <rect x="14" y="4" width="4" height="16" rx="1.5" />
  </svg>
);

function AudioPlayer({ title, desc, src }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const audio = audioRef.current;
    if (playing) {
      audio?.pause();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    if (audio && src) {
      audio.currentTime = 0;
      audio.play().catch(() => setTimeout(() => setPlaying(false), 1000));
    } else {
      setTimeout(() => setPlaying(false), 1000);
    }
  };

  return (
    <div className="mt-6 rounded-xl border border-zinc-700 bg-zinc-800 p-4">
      <audio ref={audioRef} src={src} onEnded={() => setPlaying(false)} preload="none" />
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-white shadow-md transition-all hover:bg-sky-400"
            aria-label={playing ? 'Пауза' : 'Слушать'}
          >
            {playing ? <IconPause /> : <IconPlay />}
          </button>
          <div>
            <p className="text-sm font-semibold text-white">{title}</p>
            <p className="text-xs text-slate-500">{desc}</p>
          </div>
        </div>
        <span className="text-xs text-slate-500">0:01</span>
      </div>
    </div>
  );
}

export default function Article({ articleId, onNavigate }) {
  const article = articles.find((a) => a.id === articleId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [articleId]);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="text-slate-300">Статья не найдена.</p>
        <button
          type="button"
          onClick={() => onNavigate('community')}
          className="mt-4 rounded-lg bg-gradient-to-r from-blue-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white"
        >
          ← Назад к сообществу
        </button>
      </div>
    );
  }

  const paragraphs = Array.isArray(article.text)
    ? article.text
    : article.text
      ? [article.text]
      : [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <button
        type="button"
        onClick={() => onNavigate('community')}
        className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        ← Назад к сообществу
      </button>

      <article className="mt-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        <div className="bg-gradient-to-r from-blue-600 to-pink-600 p-8">
          <span className="text-3xl">{article.icon}</span>
          <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
            {article.title}
          </h1>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-white/85">{article.meta}</p>
        </div>

        <div className="space-y-3 p-6 sm:p-8">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {p}
            </p>
          ))}

          <AudioPlayer title={article.audio} desc={article.audioDesc} src={article.src} />
        </div>
      </article>
    </div>
  );
}
