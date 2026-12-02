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
          <div data-reveal="" style={{ '--delay': '60ms' }}>
            <LazyImage
              portrait
              src="/images/wanjiru-portrait.jpg"
              caption="Wanjiru · Lead Photographer"
              alt="Portrait of Wanjiru, Nuru Studio photographer in Nairobi"
              width={680}
              height={800}
              eager
            />
          </div>
          <div className="about-copy" data-reveal="" style={{ '--delay': '140ms' }}>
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
          <div className="stats-grid" data-reveal="">
            <StatCard value={8} suffix="+" label="Years of experience" />
            <StatCard value={120} suffix="+" label="Projects delivered" />
            <StatCard value={40} suffix="+" label="Happy clients" />
          </div>
        </section>

        <section className="section" data-reveal="">
          <p className="eyebrow">Trusted by</p>
          <div className="logo-row">
            {['Safaricom', 'East Africa', 'The Social House', 'Kampala House'].map((brand) => (
              <div className="client-logo" key={brand}>
                {brand}
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 data-reveal="">Client stories</h2>
          <div className="quotes-grid">
            <article className="quote-card" data-reveal="" style={{ '--delay': '0ms' }}>
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <p>Wanjiru gave us photographs that feel timeless.</p>
              <strong>— Carol &amp; Peter</strong>
            </article>
            <article className="quote-card" data-reveal="" style={{ '--delay': '90ms' }}>
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <p>Every guest felt at ease around the camera.</p>
              <strong>— Maureen, event host</strong>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
