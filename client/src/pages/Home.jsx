import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LazyImage from '../components/LazyImage.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SEO from '../components/SEO.jsx';
import { api } from '../api/client.js';
import { fallbackProjects } from '../data/fallbackProjects.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
export default function Home() {
  const [projects, setProjects] = useState(fallbackProjects);
  const { t } = useLanguage();
  useEffect(() => {
    api
      .get('/projects')
      .then((data) => setProjects(Array.isArray(data) && data.length ? data : fallbackProjects))
      .catch(() => setProjects(fallbackProjects));
  }, []);
  const testimonials = [
    'Wanjiru made every moment feel effortless. The photographs feel completely us.',
    'Warm, organised and so creative. Our team was comfortable in every frame.',
    'Every detail was beautifully noticed, and we can relive the day again and again.',
  ];
  return (
    <>
      <SEO
        title="Nuru Studio | Wedding Photographer Nairobi"
        description="Wedding and events photographer in Nairobi, Kenya. Natural, joyful photography for weddings and brands."
        localBusiness
      />
      <main id="content" className="container">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{t('home.eyebrow')}</p>
              <h1>{t('home.h1')}</h1>
              <p>{t('home.subtext')}</p>
              <div className="hero-actions">
                <Link className="btn btn-primary" to="/projects">
                  {t('buttons.viewWork')}
                </Link>
                <a
                  className="btn btn-outline"
                  href="https://wa.me/254700000000"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('buttons.whatsapp')}
                </a>
              </div>
            </div>
            <LazyImage
              slides={[
                '/images/hero-wedding.jpg',
                '/images/karen-garden-wedding.jpg',
                '/images/diani-engagement.jpg',
                '/images/naivasha-elopement.jpg',
              ]}
              eager
              className="hero-placeholder"
              caption="Wedding photography"
              alt="Wedding photography by Nuru Studio"
            />
          </div>
        </section>
        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t('home.selected')}</p>
              <h2>{t('home.featured')}</h2>
            </div>
            <Link to="/projects">{t('buttons.viewAll')} →</Link>
          </div>
          <div className="card-grid">
            {projects
              .filter((p) => p.featured)
              .slice(0, 3)
              .map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
          </div>
        </section>
        <section className="strip" aria-label={t('home.how')}>
          <div className="strip-item">
            <span className="strip-num">1</span>
            <div>
              <strong>Check date</strong>
              <p>Choose your preferred shoot day.</p>
            </div>
          </div>
          <div className="strip-item">
            <span className="strip-num">2</span>
            <div>
              <strong>Send enquiry</strong>
              <p>Share your story and 30% deposit.</p>
            </div>
          </div>
          <div className="strip-item">
            <span className="strip-num">3</span>
            <div>
              <strong>Get confirmation</strong>
              <p>Receive a confirmed plan and timeline.</p>
            </div>
          </div>
        </section>
        <section className="section">
          <p className="eyebrow">{t('home.testimonials')}</p>
          <h2>Kind words</h2>
          <div className="quotes-grid">
            {testimonials.map((q, i) => (
              <article className="quote-card" key={q}>
                <p>“{q}”</p>
                <strong>{['Achieng & David', 'Mercy, Safaricom', 'Joan & Brian'][i]}</strong>
              </article>
            ))}
          </div>
        </section>
        <section className="cta-band">
          <div>
            <p className="eyebrow">Availability</p>
            <h2>{t('home.cta')}</h2>
            <p>{t('home.ctaSub')}</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-primary" to="/contact#availability">
              {t('nav.checkDate')}
            </Link>
            <a
              className="btn btn-outline"
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('buttons.whatsapp')}
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
