import { useRef, useState } from 'react';
import { articles } from '../data/articles';
import { useArticleStats } from '../hooks/useArticleStats';

const IconEye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-slate-400">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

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
    <div className="mt-4 rounded-xl border border-zinc-700 bg-zinc-800 p-4">
      <audio ref={audioRef} src={src} onEnded={() => setPlaying(false)} preload="none" />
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
    </div>
  );
}

function ArticleCard({ article, onOpenArticle }) {
  const { likes, liked, views, toggleLike } = useArticleStats(article.id);

  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition hover:border-zinc-600 sm:p-6">
      <div className="flex items-start gap-4">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${article.bg} text-lg`}>
          {article.icon}
        </span>
        <div>
          <h2 className="text-lg font-bold text-white sm:text-xl">{article.title}</h2>
          <p className="mt-1 text-xs text-slate-500">{article.meta}</p>
          <p className="mt-2 text-sm text-slate-300">{article.text[0]}</p>
          <button
            type="button"
            onClick={() => onOpenArticle(article.id)}
            className="mt-3 text-xs font-semibold text-pink-500 hover:text-pink-400"
          >
            Читать статью →
          </button>
        </div>
      </div>

      <AudioPlayer title={article.audio} desc={article.audioDesc} src={article.audio} />

      <div className="mt-4 flex items-center justify-between border-t border-zinc-800 pt-3">
        <button
          type="button"
          onClick={toggleLike}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs transition ${
            liked
              ? 'border-pink-500/60 bg-pink-500/10 text-pink-400'
              : 'border-zinc-700 text-slate-400 hover:border-pink-500/40 hover:text-pink-400'
          }`}
          aria-label={liked ? 'Убрать лайк' : 'Поставить лайк'}
        >
          <span className={liked ? 'text-pink-500' : ''}>{liked ? '♥' : '♡'}</span>
          {likes}
        </button>

        <span className="flex items-center gap-1.5 text-xs text-slate-400">
          <IconEye /> {views} просмотров
        </span>
      </div>
    </article>
  );
}

export default function Community({ onOpenArticle, onNavigate }) {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <section className="pt-12 text-center">
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Сообщество
          </span>
        </h1>
        <p className="mt-2 text-sm text-slate-400">Полезные статьи для родителей и педагогов</p>
      </section>

      <section className="mt-10 space-y-6">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} onOpenArticle={onOpenArticle} />
        ))}
      </section>

      <section className="my-12 rounded-2xl border border-zinc-800 bg-zinc-900 p-10 text-center">
        <span className="text-3xl text-pink-500">♥</span>
        <h2 className="mt-4 text-xl font-bold text-white">Больше статей скоро!</h2>
        <p className="mt-2 text-sm text-slate-400">Следите за обновлениями</p>
      </section>
    </div>
  );
}
