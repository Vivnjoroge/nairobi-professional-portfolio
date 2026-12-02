import { useEffect, useState } from 'react';
import EnquiryForm from '../components/EnquiryForm.jsx';
import AvailabilityCalendar from '../components/AvailabilityCalendar.jsx';
import NairobiMap from '../components/NairobiMap.jsx';
import SEO from '../components/SEO.jsx';
import { api } from '../api/client.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Contact() {
  const [services, setServices] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    api
      .get('/services')
      .then(setServices)
      .catch(() => setServices([]));
    if (window.location.hash === '#availability') {
      setTimeout(() => document.querySelector('#availability')?.scrollIntoView(), 300);
    }
  }, []);

  return (
    <>
      <SEO
        title="Book Wanjiru | Nuru Studio Contact"
        description="Check photography availability and send an enquiry to Wanjiru in Nairobi."
      />
      <main id="content" className="container section">
        <div className="contact-grid">
          <div data-reveal="">
            <p className="eyebrow">{t('contact.eyebrow')}</p>
            <h1>{t('contact.h1')}</h1>
            <EnquiryForm
              services={services}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
          </div>
          <aside className="contact-aside">
            <article className="info-card whatsapp-card" data-reveal="" style={{ '--delay': '60ms' }}>
              <h2>{t('contact.whatsappTitle')}</h2>
              <a
                className="btn"
                style={{ background: 'var(--whatsapp)', color: 'white' }}
                href="https://wa.me/254700000000?text=Hi%20Wanjiru%2C%20I%27d%20like%20to%20check%20availability"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('buttons.chatNow')}
              </a>
            </article>
            <article
              className="info-card"
              style={{ marginTop: 16, '--delay': '110ms' }}
              data-reveal=""
            >
              <h3>{t('contact.direct')}</h3>
              <p>
                <a href="tel:+254700000000">+254 700 000 000</a>
              </p>
              <p>
                <a href="mailto:hello@nurustudio.co.ke">hello@nurustudio.co.ke</a>
              </p>
              <p>{t('contact.reply')}</p>
            </article>
            <div style={{ marginTop: 16, '--delay': '160ms' }} data-reveal="">
              <AvailabilityCalendar selected={selectedDate} onSelect={setSelectedDate} />
            </div>
            <div style={{ marginTop: 16, '--delay': '210ms' }} data-reveal="">
              <NairobiMap />
            </div>
            <article
              className="info-card mpesa-card"
              style={{ marginTop: 16, '--delay': '260ms' }}
              data-reveal=""
            >
              <h3>{t('contact.mpesa')}</h3>
              <p>
                <strong>Paybill/Till:</strong> {import.meta.env.VITE_MPESA_TILL || '000000'}
              </p>
              <p>
                <strong>Account name:</strong> Nuru Studio
              </p>
              <p>Use your name as the account reference.</p>
            </article>
          </aside>
        </div>
      </main>
    </>
  );
}
