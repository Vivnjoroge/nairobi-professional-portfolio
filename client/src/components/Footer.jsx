import { Link } from 'react-router-dom';
import { Logo } from './Logo.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useLowData } from '../context/LowDataContext.jsx';
export default function Footer() {
  const { language, setLanguage, t } = useLanguage();
  const { enabled, setEnabled } = useLowData();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{t('footer.tagline')}</p>
          </div>
          <div>
            <strong>{t('footer.links')}</strong>
            <p>
              <Link to="/about">{t('nav.about')}</Link>
            </p>
            <p>
              <Link to="/services">{t('nav.services')}</Link>
            </p>
            <p>
              <Link to="/projects">{t('nav.projects')}</Link>
            </p>
          </div>
          <div>
            <strong>Social</strong>
            <p>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </p>
            <p>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </p>
            <p>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                TikTok
              </a>
            </p>
          </div>
          <div>
            <strong>Contact</strong>
            <p>
              <a href="https://wa.me/254700000000">WhatsApp</a>
            </p>
            <p>
              <a href="mailto:hello@nurustudio.co.ke">hello@nurustudio.co.ke</a>
            </p>
            <p>
              <a href="tel:+254700000000">+254 700 000 000</a>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t('footer.copyright')}</span>
          <div className="footer-actions">
            <div className="lang-pill">
              <button
                className={language === 'en' ? 'active' : ''}
                onClick={() => setLanguage('en')}
              >
                EN
              </button>
              <button
                className={language === 'sw' ? 'active' : ''}
                onClick={() => setLanguage('sw')}
              >
                SW
              </button>
            </div>
            <button className="chip" aria-pressed={enabled} onClick={() => setEnabled(!enabled)}>
              {t('footer.lowData')}: {enabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
