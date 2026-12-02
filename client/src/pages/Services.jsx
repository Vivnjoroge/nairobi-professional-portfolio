import { useEffect, useState } from 'react';
import ServiceCard from '../components/ServiceCard.jsx';
import SEO from '../components/SEO.jsx';
import { api } from '../api/client.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Services() {
  const [services, setServices] = useState([]);
  const [open, setOpen] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    api
      .get('/services')
      .then(setServices)
      .catch(() => setServices([]));
  }, []);

  const faqs = [
    ['How soon should I book?', 'Four to eight weeks is ideal for events and 3–6 months for weddings.'],
    ['Can I customise a package?', 'Yes. Tell me the hours, locations and deliverables you need for a custom quote.'],
    ['How does the M-Pesa deposit work?', 'Pay 30% to the studio Till, enter the confirmation code in your enquiry and send the reference.'],
    ['When do I receive my photos?', 'Highlights are shared shortly after the shoot, with the full gallery usually within 3–4 weeks.'],
    ['Do you travel outside Nairobi?', 'Yes, across Kenya. Transport and accommodation are quoted transparently.'],
    ['Can you photograph my corporate event?', 'Yes. The Premium package is designed for long, high-volume and brand-led events.'],
  ];

  return (
    <>
      <SEO
        title="Photography Packages Nairobi | Nuru Studio"
        description="Wedding, event and corporate photography packages in Nairobi, Kenya."
      />
      <main id="content" className="container section">
        <div data-reveal="">
          <p className="eyebrow">{t('services.eyebrow')}</p>
          <h1>{t('services.h1')}</h1>
          <p className="lead-subtext" style={{ maxWidth: 650 }}>
            {t('services.subtext')}
          </p>
        </div>

        <div className="service-grid" style={{ marginTop: 32 }}>
          {services.map((s, idx) => (
            <div key={s.id} data-reveal="" style={{ '--delay': `${idx * 80}ms` }}>
              <ServiceCard service={s} />
            </div>
          ))}
        </div>

        <section className="section">
          <h2 data-reveal="">{t('services.how')}</h2>
          <div className="steps">
            {[
              'Check my date',
              'Send enquiry',
              'Pay deposit via M-Pesa and share the reference',
              'Confirmation and shoot day',
            ].map((step, i) => (
              <article
                className="step"
                key={step}
                data-reveal=""
                style={{ '--delay': `${i * 75}ms` }}
              >
                <span className="step-index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 data-reveal="">{t('services.faq')}</h2>
          <div className="faq-list" data-reveal="">
            {faqs.map(([q, a], i) => (
              <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={q}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {open === i ? '−' : '+'}
                  </span>
                </button>
                <div className="faq-answer-wrap" aria-hidden={open !== i}>
                  <div className="faq-answer">{a}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
