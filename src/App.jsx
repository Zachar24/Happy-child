import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Article from './pages/Article';
import Community from './pages/Community';
import Assistant from './pages/Assistant';
import Contacts from './pages/Contacts';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import { getCurrentUser, logout } from './auth';

// Читаем текущую страницу из адресной строки: #/article/prepare → 'article' + id
const readHash = () => {
  const hash = window.location.hash.replace(/^#\/?/, ''); // убираем '#/'
  if (!hash) return { page: 'home', articleId: null };

  const [page, param] = hash.split('/');
  if (page === 'article' && param) return { page: 'article', articleId: param };
  return { page: page || 'home', articleId: null };
};

export default function App() {
  // Начальное состояние берём из URL, а не из 'home'
  const [{ page, articleId }, setState] = useState(readHash);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  // Реагируем на кнопки «назад/вперёд» браузера
  useEffect(() => {
    const onHashChange = () => setState(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextPage, nextArticleId = null) => {
    const hash = nextArticleId ? `#/${nextPage}/${nextArticleId}` : `#/${nextPage}`;
    if (window.location.hash !== hash) {
      window.location.hash = hash; // меняет URL и триггерит hashchange
    } else {
      setState({ page: nextPage, articleId: nextArticleId });
    }
  };

  const handleAuth = () => setUserState(getCurrentUser());
  const [user, setUserState] = useState(getCurrentUser());

  const handleLogout = () => {
    logout();
    setUserState(null);
    navigate('home');
  };

  const renderPage = () => {
    switch (page) {
      case 'about':
        return <About onNavigate={navigate} />;
      case 'article':
        return <Article articleId={articleId} onNavigate={navigate} />;
      case 'community':
        return <Community onOpenArticle={(id) => navigate('article', id)} onNavigate={navigate} />;
      case 'assistant':
        return <Assistant />;
      case 'contacts':
        return <Contacts />;
      case 'login':
        return <Login onNavigate={navigate} onAuth={handleAuth} />;
      case 'register':
        return <Register onNavigate={navigate} onAuth={handleAuth} />;
      case 'profile':
        return <Profile user={user} onLogout={handleLogout} onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} onOpenArticle={(id) => navigate('article', id)} />;
    }
  };

  const isAuthPage = page === 'login' || page === 'register';

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d13] text-white">
      {!isAuthPage && (
        <Header page={page} onNavigate={navigate} user={user} onLogout={handleLogout} />
      )}

      <main className="flex-1">{renderPage()}</main>

      {!isAuthPage && <Footer onNavigate={navigate} />}
    </div>
  );
}
