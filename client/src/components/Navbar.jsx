import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Logo } from './Logo.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const links = [
    ['/', 'nav.home'],
    ['/about', 'nav.about'],
    ['/services', 'nav.services'],
    ['/projects', 'nav.projects'],
    ['/contact', 'nav.contact'],
  ];
  return (
    <header className="navbar">
      <nav className="nav-inner container" aria-label="Primary">
        <Logo />
        <div className="nav-links">
          {links.map(([to, key]) => (
            <NavLink
              key={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              to={to}
            >
              {t(key)}
            </NavLink>
          ))}
        </div>
        <div className="nav-links">
          <div className="lang-pill" aria-label="Language">
            <button
              className={language === 'en' ? 'active' : ''}
              onClick={() => setLanguage('en')}
              aria-label="English"
            >
              EN
            </button>
            <button
              className={language === 'sw' ? 'active' : ''}
              onClick={() => setLanguage('sw')}
              aria-label="Swahili"
            >
              SW
            </button>
          </div>
          <Link className="btn btn-primary" to="/contact#availability">
            {t('nav.checkDate')}
          </Link>
        </div>
        <button
          className="hamburger"
          aria-expanded={open}
          aria-label={t('nav.menu')}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      {open && (
        <div className="mobile-menu container">
          {links.map(([to, key]) => (
            <NavLink key={to} onClick={() => setOpen(false)} to={to}>
              {t(key)}
            </NavLink>
          ))}
          <div className="lang-pill">
            <button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')}>
              EN
            </button>
            <button className={language === 'sw' ? 'active' : ''} onClick={() => setLanguage('sw')}>
              SW
            </button>
          </div>
          <Link
            className="btn btn-primary"
            onClick={() => setOpen(false)}
            to="/contact#availability"
          >
            {t('nav.checkDate')}
          </Link>
        </div>
      )}
    </header>
  );
}
