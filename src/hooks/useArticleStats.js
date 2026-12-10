import { useEffect, useState } from 'react';

const read = (key, fallback = 0) => {
  const raw = localStorage.getItem(key);
  return raw === null ? fallback : parseInt(raw, 10) || 0;
};

export function useArticleStats(id) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [views, setViews] = useState(0);

  // Загружаем сохранённые цифры при открытии страницы
  useEffect(() => {
    setLikes(read(`post-${id}-likes`));
    setLiked(localStorage.getItem(`post-${id}-liked`) === '1');
    setViews(read(`post-${id}-views`));
  }, [id]);

  // Просмотр: +1 раз за сессию браузера (F5 и повторные заходы в этой сессии не накручивают)
  useEffect(() => {
    const sessionKey = `viewed-${id}`;
    if (sessionStorage.getItem(sessionKey)) return;

    const next = read(`post-${id}-views`) + 1;
    localStorage.setItem(`post-${id}-views`, String(next));
    sessionStorage.setItem(sessionKey, '1');
    setViews(next);
  }, [id]);

  const toggleLike = () => {
    const wasLiked = localStorage.getItem(`post-${id}-liked`) === '1';
    const nextLikes = wasLiked ? Math.max(0, likes - 1) : likes + 1;

    localStorage.setItem(`post-${id}-liked`, wasLiked ? '0' : '1');
    localStorage.setItem(`post-${id}-likes`, String(nextLikes));

    setLiked(!wasLiked);
    setLikes(nextLikes);
  };

  return { likes, liked, views, toggleLike };
}
