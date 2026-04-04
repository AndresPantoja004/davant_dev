import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import AuthModal from './AuthModal';
import ProfileMenu from './ProfileMenu';
import './Navbar.css';

const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
);

const Navbar = () => {
  const { user, buildWhatsAppUrl } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleCotizar = (e) => {
    if (!user) {
      e.preventDefault();
      setAuthOpen(true);
      closeMenu();
    }
  };

  const cotizarUrl = user ? buildWhatsAppUrl() : '#';

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="logo">
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src="/favicon.svg" alt="Davant Logo" style={{ width: '28px', height: '28px' }} />
            Davant<span>.</span>
          </a>
        </div>

        {/* Desktop nav links */}
        <div className="nav-desktop-links">
          <a href="#services">Servicios</a>
          <a href="#projects">Proyectos</a>
          <a href="#pricing">Planes</a>
        </div>

        <div className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}>
          <div className="nav-mobile-header">
            <span className="nav-mobile-brand" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <img src="/favicon.svg" alt="Davant Logo" style={{ width: '24px', height: '24px' }} />
              Davant<span>.</span>
            </span>
            <button className="nav-mobile-close" onClick={closeMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          {user && (
            <div className="nav-mobile-user">
              <div className="nav-mobile-avatar" style={{ background: user.avatarColor }}>
                {(user.type === 'company' ? user.companyName : user.fullName || '').charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="nav-mobile-name">{user.type === 'company' ? user.companyName : user.fullName}</p>
                <p className="nav-mobile-email">{user.email}</p>
              </div>
            </div>
          )}

          <div className="nav-mobile-links">
            <span className="nav-mobile-label">Navegación</span>
            <a href="#services" onClick={closeMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              Servicios
            </a>
            <a href="#projects" onClick={closeMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              Proyectos
            </a>
            <a href="#pricing" onClick={closeMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              Planes
            </a>
          </div>

          <div className="nav-mobile-actions">
            <button className="theme-toggle-mobile" onClick={toggleTheme}>
              {isDark ? <SunIcon /> : <MoonIcon />}
              <span>{isDark ? 'Modo Claro' : 'Modo Oscuro'}</span>
            </button>
            {!user && (
              <button
                className="btn btn-outline nav-cta-mobile"
                onClick={() => { setAuthOpen(true); closeMenu(); }}
              >
                Registrarse
              </button>
            )}
            <a
              href={cotizarUrl}
              target={user ? '_blank' : undefined}
              rel={user ? 'noopener noreferrer' : undefined}
              className="btn btn-primary nav-cta-mobile"
              onClick={(e) => { handleCotizar(e); closeMenu(); }}
            >
              Cotizar Ahora
            </a>
          </div>
        </div>

        {/* Desktop right side */}
        <div className="nav-right">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          {!user ? (
            <button className="btn btn-outline nav-auth-btn" onClick={() => setAuthOpen(true)}>
              Registrarse
            </button>
          ) : null}
          <a
            href={cotizarUrl}
            target={user ? '_blank' : undefined}
            rel={user ? 'noopener noreferrer' : undefined}
            className="btn btn-primary nav-cta"
            onClick={handleCotizar}
          >
            Cotizar Ahora
          </a>
          {user && <ProfileMenu />}
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="nav-mobile-right">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className={`hamburger ${menuOpen ? 'hamburger--active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {menuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}
      </nav>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
};

export default Navbar;
