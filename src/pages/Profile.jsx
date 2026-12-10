import { useState } from 'react';
import { updateProfile, changePassword, deleteAccount } from '../auth';

const Toggle = ({ label, hint, value, onChange }) => (
  <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-800/40 px-4 py-3">
    <span>
      <span className="block text-sm font-medium text-white">{label}</span>
      {hint && <span className="mt-0.5 block text-xs text-slate-500">{hint}</span>}
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${value ? 'bg-pink-500' : 'bg-zinc-600'}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${value ? 'left-[22px]' : 'left-0.5'}`}
      />
    </button>
  </label>
);

const Field = ({ label, type = 'text', value, onChange, placeholder = '', disabled = false, maxLength = '100' }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-semibold text-slate-400">{label}</span>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      maxLength={maxLength}
      className={`w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-pink-500 ${
        disabled ? 'cursor-not-allowed opacity-60' : ''
      }`}
    />
  </label>
);

export default function Profile({ user, onLogout, onNavigate }) {
  const [form, setForm] = useState(() => ({
    name: user?.name || '',
    email: user?.email || '',
    childName: user?.childName || '',
    childAge: user?.childAge || '',
    kindergarten: user?.kindergarten || '',
    notifyEmail: user?.notifyEmail ?? true,
    notifyArticles: user?.notifyArticles ?? true,
    autoplayAudio: user?.autoplayAudio ?? true,
  }));
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState('');

  const [pwOld, setPwOld] = useState('');
  const [pwNew, setPwNew] = useState('');
  const [pwMessage, setPwMessage] = useState(null);

  const [showDelete, setShowDelete] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const set = (key) => (e) => {
    const val = typeof e === 'boolean' ? e : e.target.value;
    setForm((f) => ({ ...f, [key]: val }));
    setSaved(false);
    setSaveError('');
  };

  const save = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      setSaveError('Имя должно быть не короче 2 символов');
      return;
    }
    const res = updateProfile(form);
    if (!res.ok) {
      setSaveError(res.error);
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const submitPassword = (e) => {
    e.preventDefault();
    setPwMessage(null);
    const res = changePassword(pwOld, pwNew);
    setPwMessage({ ok: res.ok, text: res.ok ? 'Пароль изменён' : res.error });
    if (res.ok) {
      setPwOld('');
      setPwNew('');
    }
  };

  const confirmDelete = () => {
    const res = deleteAccount();
    if (res.ok) {
      setShowDelete(false);
      onLogout();
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="bg-gradient-to-r from-blue-400 to-pink-400 bg-clip-text text-center text-3xl font-extrabold text-transparent">
        Профиль и настройки
      </h1>

      <section className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        <div className="flex items-center gap-4 bg-gradient-to-r from-blue-600/30 to-pink-600/30 p-6">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-pink-500 text-xl font-bold text-white">
            {(form.name || '?').trim().slice(0, 1).toUpperCase()}
          </span>
          <div>
            <p className="text-lg font-bold text-white">{form.name || 'Гость'}</p>
            <p className="text-sm text-slate-400">{form.email || 'почта не указана'}</p>
          </div>
        </div>

        <form onSubmit={save} className="space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ваше имя" value={form.name} onChange={set('name')} placeholder="Анна Иванова" maxLength="50" />
            <Field label="Электронная почта" type="email" value={form.email} disabled placeholder="anna@mail.ru" />
          </div>

          <div className="border-t border-zinc-800 pt-4">
            <h2 className="mb-3 text-sm font-bold text-white">Информация о ребёнке</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Имя ребёнка" value={form.childName} onChange={set('childName')} placeholder="Миша" maxLength="50" />
              <Field label="Возраст" value={form.childAge} onChange={set('childAge')} placeholder="3 года" maxLength="30" />
            </div>
            <div className="mt-4">
              <Field label="Детский сад / группа" value={form.kindergarten} onChange={set('kindergarten')} placeholder="Сад №12, группа «Ромашки»" maxLength="100" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button type="button" onClick={onLogout} className="text-sm text-red-400 transition hover:text-red-300">
              Выйти из аккаунта
            </button>
            <button type="submit" className="rounded-xl bg-gradient-to-r from-blue-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90">
              Сохранить
            </button>
          </div>

          {saved && <p className="text-center text-sm text-emerald-400">✓ Изменения сохранены</p>}
          {saveError && <p className="text-center text-sm text-red-400">{saveError}</p>}
        </form>
      </section>

      <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-sm font-bold text-white">Настройки</h2>
        <div className="mt-4 space-y-3">
          <Toggle label="Уведомления по почте" hint="Новые статьи и ответы на вопросы" value={form.notifyEmail} onChange={set('notifyEmail')} />
          <Toggle label="Новинки сообщества" hint="Сообщать об обсуждениях и историях родителей" value={form.notifyArticles} onChange={set('notifyArticles')} />
          <Toggle label="Автовоспроизведение аудио" hint="Проигрывать аудиоверсии статей сразу при открытии" value={form.autoplayAudio} onChange={set('autoplayAudio')} />
        </div>
        <p className="mt-4 text-xs text-slate-500">Настройки сохраняются кнопкой «Сохранить» в профиле.</p>
      </section>

      <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-sm font-bold text-white">Смена пароля</h2>
        <form onSubmit={submitPassword} className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Текущий пароль" type="password" value={pwOld} onChange={(e) => setPwOld(e.target.value)} placeholder="••••••••" maxLength="100" />
          <Field label="Новый пароль" type="password" value={pwNew} onChange={(e) => setPwNew(e.target.value)} placeholder="Минимум 8 символов, буквы и цифры" maxLength="100" />
          <div className="sm:col-span-2">
            <button type="submit" className="rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-pink-500">
              Изменить пароль
            </button>
            {pwMessage && (
              <p className={`mt-3 text-sm ${pwMessage.ok ? 'text-emerald-400' : 'text-red-400'}`}>
                {pwMessage.text}
              </p>
            )}
          </div>
        </form>
      </section>

      <section className="mt-6 rounded-2xl border border-red-900/50 bg-red-950/20 p-6">
        <h2 className="text-sm font-bold text-red-400">Удаление аккаунта</h2>
        <p className="mt-2 text-sm text-slate-400">
          Аккаунт, данные о ребёнке и все настройки будут удалены безвозвратно. Это действие нельзя отменить.
        </p>
        <button
          type="button"
          onClick={() => setShowDelete(true)}
          className="mt-4 rounded-xl border border-red-500/60 px-5 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
        >
          Удалить аккаунт
        </button>
      </section>

      <p className="mt-4 text-center text-sm text-slate-500">
        <button onClick={() => onNavigate('home')} className="hover:text-slate-300">← На главную</button>
      </p>

      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-zinc-700 bg-zinc-900 p-6">
            <h3 className="text-lg font-bold text-white">Удалить аккаунт?</h3>
            <p className="mt-2 text-sm text-slate-400">
              Все данные будут потеряны безвозвратно. Для подтверждения введите слово «удалить»:
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="удалить"
              className="mt-3 w-full rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-red-500"
            />
            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowDelete(false);
                  setDeleteConfirmText('');
                }}
                className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-slate-300 hover:text-white"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleteConfirmText.trim().toLowerCase() !== 'удалить'}
                className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Удалить навсегда
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
