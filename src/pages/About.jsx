const IconBook = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
  </svg>
);

const IconUsers = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M16 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <circle cx="9" cy="7" r="4" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const IconMessage = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  </svg>
);


const IconHeart = ({ c = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={c}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const reasons = [
  {
    icon: <IconBook />,
    title: 'Советы экспертов',
    text: 'Практические подсказки от детских психологов и педагогов. Без воды — только то, что реально работает в повседневной жизни.',
  },
  {
    icon: <IconUsers />,
    title: 'Опыт живых людей',
    text: 'Истории и лайфхаки от родителей, которые уже прошли этот путь. Иногда один короткий рассказ помогает больше, чем длинная статья.',
  },
  {
    icon: <IconMessage />,
    title: 'Тёплое сообщество',
    text: 'Можно задать вопрос и получить ответ от тех, кто понимает, через что проходят мамы и папы. Без осуждения, с поддержкой.',
  },
];

const doing = [
  {
    color: 'bg-blue-500',
    title: 'Консультируем со знанием дела',
    text: 'Проверенные советы: как подготовить ребёнка к первому дню в саду, как выстроить мягкий ритуал прощания и как пережить первые недели без постоянных слёз.',
  },
  {
    color: 'bg-pink-500',
    title: 'Делимся опытом',
    text: 'Вместе с родителями собираем реальные истории: как собрать шкафчик, какой режим помогает по утрам и какие маленькие «фишки» делают день спокойнее.',
  },
  {
    color: 'bg-purple-500',
    title: 'Учим общаться с воспитателями',
    text: 'Расскажем, как мягко выстроить диалог с педагогом, как рассказать об особенностях ребёнка и как вместе решить небольшую проблему в группе.',
  },
  {
    color: 'bg-violet-500',
    title: 'Создаём полезный контент',
    text: 'Короткие заметки, развёрнутые статьи и аудиоразговоры. Выбирайте формат, который сейчас удобнее, и читайте в своём темпе.',
  },
];

export default function About({ onNavigate }) {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 p-8 text-center sm:p-12">
        <h1 className="text-2xl font-extrabold text-white sm:text-4xl">
          Проект «Уютный переход в садик с любовью»
        </h1>
        <p className="mt-4 text-sm text-white/90 sm:text-base">
          Современные подходы к адаптации, чтобы первый шаг в сад был мягким и радостным.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-10">
        <h2 className="text-xl font-bold text-blue-400 sm:text-2xl">
          Садик без слёз? Это возможно!
        </h2>

        <p className="mt-4 text-sm text-slate-300 sm:text-base">
          Первый поход в детский сад — важный шаг не только для малыша, но и для всей семьи. Как часто этот «праздник» омрачается тревогой, страхом разлуки и утренними капризами… Мы уверены: так быть не должно.
        </p>

        <blockquote className="mt-6 rounded-xl border-l-4 border-pink-500 bg-zinc-800 p-5 text-sm text-slate-200 sm:text-base">
          «Уютный переход в садик с любовью» — это проект, созданный студентами педагогического колледжа специально для вас. Мы объединили свежие знания современной педагогики, мудрость опытных наставников и реальные лайфхаки от родителей, чтобы превратить адаптацию в бережное и радостное приключение.
        </blockquote>

        <p className="mt-6 text-sm text-slate-300 sm:text-base">
          Здесь вы не найдёте сухих лекций. Только живое общение, проверенные рекомендации и поддержка тех, кто действительно понимает, что проходят мамы и папы первосадовцев… то есть, первосадовцы!
        </p>

        <p className="mt-4 text-sm font-medium text-pink-400 sm:text-base">
          Присоединяйтесь к нашему уютному сообществу. Вместе мы сделаем первый шаг в большой мир мягким.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-800/60 p-6 text-sm text-slate-300">
            <p className="mb-2 font-medium text-pink-400">Для кого это</p>
            <p>Для тех, кто только собирается в садик, для тех, кто в самом начале пути, и для тех, кому нужна тёплая подсказка прямо сейчас.</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-800/60 p-6 text-sm text-slate-300">
            <p className="mb-2 font-medium text-pink-400">Что здесь есть</p>
            <p>Статьи с конкретными шагами, короткие аудиоразговоры и сообщество, где можно поделиться своей историей.</p>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 to-pink-600 p-6 sm:p-10">
        <h2 className="text-center text-xl font-bold text-white sm:text-2xl">Почему вам стоит быть с нами?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-2xl bg-black/25 p-6 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white">
                {r.icon}
              </span>
              <h3 className="mt-4 font-semibold text-white">{r.title}</h3>
              <p className="mt-2 text-xs text-white/85 sm:text-sm">{r.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-white sm:text-base">
          Заходите к нам на огонёк. Давайте растить счастливых детей без лишнего стресса.
        </p>
      </section>

      <section className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 sm:p-10">
        <h2 className="text-center text-xl font-bold text-purple-400 sm:text-2xl">Что мы делаем?</h2>
        <div className="mt-8 space-y-6">
          {doing.map((d) => (
            <div key={d.title} className="flex gap-4">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${d.color} text-white`}>
                ✦
              </span>
              <div>
                <h3 className="font-semibold text-white">{d.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{d.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="my-12 rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-center sm:p-10">
        <h2 className="text-xl font-bold text-purple-400 sm:text-2xl">Кто мы</h2>
        <span className="mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-full bg-pink-500/20 text-pink-500">
          <IconHeart />
        </span>
        <p className="mx-auto mt-6 max-w-2xl text-sm text-slate-300 sm:text-base">
          Мы — команда студентов, которые горят своим делом и хотят внедрять современные подходы в дошкольное образование. Рядом с нами — мудрые наставники и родители-практики, готовые делиться опытом.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-pink-400 sm:text-base">
          Присоединяйтесь к нашему уютному сообществу. Вместе мы сделаем переход в садик временем радостных открытий!
        </p>
        <button
          type="button"
          onClick={() => onNavigate('community')}
          className="mt-8 rounded-xl bg-gradient-to-r from-blue-500 to-pink-500 px-4 py-2 text-sm text-white shadow-md transition-all hover:shadow-lg sm:text-base"
        >
          Присоединиться к сообществу
        </button>
      </section>
    </div>
  );
}
