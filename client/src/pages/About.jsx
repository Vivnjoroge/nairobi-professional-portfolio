import LazyImage from '../components/LazyImage.jsx';
import StatCard from '../components/StatCard.jsx';
import SEO from '../components/SEO.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function About() {
  const { t } = useLanguage();
  return (
    <>
      <SEO
        title="About Wanjiru | Nuru Studio Nairobi"
        description="Meet Wanjiru, Nairobi wedding and events photographer."
      />
      <main id="content" className="container section">
        <section className="about-grid">
          <LazyImage
            src="/images/wanjiru-portrait.jpg"
            eager
            portrait
            caption="Wanjiru"
            alt="Portrait of Wanjiru, Nuru Studio photographer"
          />
          <div>
            <p className="eyebrow">{t('about.eyebrow')}</p>
            <h1>{t('about.h1')}</h1>
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <a className="btn btn-primary" href="/Wanjiru-CV.pdf" download>
              {t('buttons.download')}
            </a>
          </div>
        </section>
        <section className="section">
          <div className="stats-grid">
            <StatCard value={8} suffix="+" label="Years of experience" />
            <StatCard value={120} suffix="+" label="Projects delivered" />
            <StatCard value={40} suffix="+" label="Happy clients" />
          </div>
        </section>
        <section className="section">
          <p className="eyebrow">Trusted by</p>
          <div className="logo-row">
            <div className="client-logo">Safaricom</div>
            <div className="client-logo">East Africa</div>
            <div className="client-logo">The Social House</div>
            <div className="client-logo">Kampala House</div>
          </div>
        </section>
        <section className="section">
          <h2>Client stories</h2>
          <div className="quotes-grid">
            <article className="quote-card">
              “Wanjiru gave us photographs that feel timeless.”
              <br />
              <strong>— Carol &amp; Peter</strong>
            </article>
            <article className="quote-card">
              “Every guest felt at ease around the camera.”
              <br />
              <strong>— Maureen, event host</strong>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
