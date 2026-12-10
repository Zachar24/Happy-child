const USERS_KEY = 'hc_users';
const SESSION_KEY = 'hc_session';

// Простое хеширование для демо-режима:
// пароли не хранятся в открытом виде, но это не серверная защита.
function hashPassword(password) {
  let h = 5381;
  for (let i = 0; i < password.length; i++) {
    h = (h * 33) ^ password.charCodeAt(i);
  }
  return String(h >>> 0);
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function currentUserEmail() {
  return localStorage.getItem(SESSION_KEY);
}

export function register(name, email, password, profile = {}) {
  email = email.trim().toLowerCase();

  if (name.trim().length < 2) {
    return { ok: false, error: 'Имя слишком короткое' };
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, error: 'Некорректный email' };
  }

  const users = readUsers();
  if (users.some((u) => u.email === email)) {
    return { ok: false, error: 'Этот email уже зарегистрирован' };
  }

  users.push({
    id: Date.now(),
    name: name.trim(),
    email,
    passwordHash: hashPassword(password),
    childName: (profile.childName || '').trim(),
    childAge: (profile.childAge || '').trim(),
    kindergarten: '',
    notifyEmail: true,
    notifyArticles: true,
    autoplayAudio: true,
    createdAt: new Date().toISOString(),
  });

  writeUsers(users);
  localStorage.setItem(SESSION_KEY, email);
  return { ok: true };
}

export function login(email, password) {
  email = email.trim().toLowerCase();
  const user = readUsers().find((u) => u.email === email);

  if (!user) return { ok: false, error: 'Аккаунт с таким email не найден' };
  if (user.passwordHash !== hashPassword(password)) {
    return { ok: false, error: 'Неверный пароль' };
  }

  localStorage.setItem(SESSION_KEY, email);
  return { ok: true };
}

// Возвращает полный объект пользователя без пароля
export function getCurrentUser() {
  const email = currentUserEmail();
  if (!email) return null;

  const user = readUsers().find((u) => u.email === email);
  if (!user) {
    logout();
    return null;
  }

  // миграция старых данных из ключа 'user', если они остались
  try {
    const old = JSON.parse(localStorage.getItem('user') || 'null');
    if (old && old.email === email) {
      Object.assign(user, old);
      localStorage.removeItem('user');
      writeUsers(readUsers());
    }
  } catch {
    /* пропускаем миграцию */
  }

  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

// Сохранение профиля и настроек текущего пользователя
export function updateProfile(data) {
  const email = currentUserEmail();
  if (!email) return { ok: false, error: 'Вы не авторизованы' };

  const users = readUsers();
  const index = users.findIndex((u) => u.email === email);
  if (index === -1) return { ok: false, error: 'Аккаунт не найден' };

  const allowed = [
    'name', 'childName', 'childAge', 'kindergarten',
    'notifyEmail', 'notifyArticles', 'autoplayAudio',
  ];
  allowed.forEach((key) => {
    if (key in data) users[index][key] = data[key];
  });

  writeUsers(users);
  return { ok: true };
}

export function changePassword(oldPassword, newPassword) {
  const email = currentUserEmail();
  if (!email) return { ok: false, error: 'Вы не авторизованы' };

  if (newPassword.length < 8 || !/[a-zA-Zа-яА-ЯёЁ]/.test(newPassword) || !/\d/.test(newPassword)) {
    return { ok: false, error: 'Новый пароль: минимум 8 символов, буквы и цифры' };
  }

  const users = readUsers();
  const user = users.find((u) => u.email === email);
  if (!user) return { ok: false, error: 'Аккаунт не найден' };

  if (user.passwordHash !== hashPassword(oldPassword)) {
    return { ok: false, error: 'Текущий пароль указан неверно' };
  }

  user.passwordHash = hashPassword(newPassword);
  writeUsers(users);
  return { ok: true };
}

// Полное удаление аккаунта и всех его данных
export function deleteAccount() {
  const email = currentUserEmail();
  if (!email) return { ok: false, error: 'Вы не авторизованы' };

  writeUsers(readUsers().filter((u) => u.email !== email));
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem('user');
  return { ok: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
