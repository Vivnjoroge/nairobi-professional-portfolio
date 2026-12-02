import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LazyImage from '../components/LazyImage.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SEO from '../components/SEO.jsx';
import { api } from '../api/client.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Home() {
  const [projects, setProjects] = useState([]);
  const { t } = useLanguage();

  useEffect(() => {
    api
      .get('/projects')
      .then(setProjects)
      .catch(() => setProjects([]));
  }, []);

  const testimonials = [
    'Wanjiru made every moment feel effortless. The photographs feel completely us.',
    'Warm, organised and so creative. Our team was comfortable in every frame.',
    'Every detail was beautifully noticed, and we can relive the day again and again.',
  ];
  const authors = ['Achieng & David', 'Mercy, Safaricom', 'Joan & Brian'];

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
              <div className="availability-pill" data-reveal="" style={{ '--delay': '0ms' }}>
                <span className="pulse-dot" aria-hidden="true" />
                Booking 2026 &amp; 2027 dates across Kenya
              </div>
              <p className="eyebrow" data-reveal="" style={{ '--delay': '60ms' }}>
                {t('home.eyebrow')}
              </p>
              <h1 data-reveal="" style={{ '--delay': '120ms' }}>
                {t('home.h1')}
              </h1>
              <p className="hero-lead" data-reveal="" style={{ '--delay': '180ms' }}>
                {t('home.subtext')}
              </p>
              <div className="hero-actions" data-reveal="" style={{ '--delay': '240ms' }}>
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

            <div className="hero-media-wrap" data-reveal="" style={{ '--delay': '160ms' }}>
              <div className="hero-glow" aria-hidden="true" />
              <LazyImage
                src="/images/hero-wedding.jpg"
                className="hero-placeholder"
                caption="Nairobi · Golden hour documentary"
                alt="Evening wedding sparklers celebration photographed by Nuru Studio"
                width={1000}
                height={800}
                eager
              />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-head" data-reveal="">
            <div>
              <p className="eyebrow">{t('home.selected')}</p>
              <h2>{t('home.featured')}</h2>
            </div>
            <Link className="text-link" to="/projects">
              {t('buttons.viewAll')} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="card-grid">
            {projects
              .filter((p) => p.featured)
              .slice(0, 3)
              .map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
          </div>
        </section>

        <section className="strip" aria-label={t('home.how')}>
          {[
            ['1', 'Check date', 'Choose your preferred shoot day.'],
            ['2', 'Send enquiry', 'Share your story and 30% deposit.'],
            ['3', 'Get confirmation', 'Receive a confirmed plan and timeline.'],
          ].map(([num, title, desc], idx) => (
            <div
              className="strip-item"
              key={num}
              data-reveal=""
              style={{ '--delay': `${idx * 90}ms` }}
            >
              <span className="strip-num">{num}</span>
              <div>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="section">
          <div data-reveal="">
            <p className="eyebrow">{t('home.testimonials')}</p>
            <h2>Kind words</h2>
          </div>
          <div className="quotes-grid">
            {testimonials.map((q, i) => (
              <article
                className="quote-card"
                key={q}
                data-reveal=""
                style={{ '--delay': `${i * 80}ms` }}
              >
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <p>{q}</p>
                <strong>{authors[i]}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-band" data-reveal="">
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
