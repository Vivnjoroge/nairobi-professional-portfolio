import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext.jsx';
export default function ServiceCard({ service }) {
  const { t } = useLanguage();
  return (
    <article className={`service-card ${service.featured ? 'featured' : ''}`}>
      {service.featured && <span className="popular">Most popular</span>}
      <h3>{service.name}</h3>
      <div className="price">KES {service.price.toLocaleString('en-KE')}</div>
      <p>{service.description}</p>
      <ul className="deliverables">
        {service.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p>
        <strong>{t('services.deposit')}</strong>
      </p>
      <Link
        className={`btn ${service.featured ? 'btn-primary' : 'btn-outline'}`}
        to={`/contact?service=${service.id}`}
      >
        {t('buttons.quote')}
      </Link>
    </article>
  );
}
