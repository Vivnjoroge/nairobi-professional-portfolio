import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterChips from '../components/FilterChips.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SEO from '../components/SEO.jsx';
import { api } from '../api/client.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('category') || 'All';
  const [category, setCategory] = useState(
    ['All', 'Weddings', 'Corporate', 'Events'].includes(initial) ? initial : 'All'
  );
  const [projects, setProjects] = useState([]);
  const { t } = useLanguage();

  useEffect(() => {
    api
      .get('/projects')
      .then(setProjects)
      .catch(() => setProjects([]));
  }, []);

  const filtered =
    category === 'All' ? projects : projects.filter((p) => p.category === category);

  function change(value) {
    setCategory(value);
    setParams(value === 'All' ? {} : { category: value });
  }

  return (
    <>
      <SEO
        title="Photography Portfolio | Nuru Studio"
        description="Browse wedding, corporate and events photography in Nairobi and Kenya."
      />
      <main id="content" className="container section">
        <div data-reveal="">
          <p className="eyebrow">{t('projects.eyebrow')}</p>
          <h1>{t('projects.h1')}</h1>
          <p className="lead-subtext">{t('projects.subtext')}</p>
        </div>
        <div className="filter-bar" data-reveal="" style={{ '--delay': '80ms' }}>
          <FilterChips
            categories={['All', 'Weddings', 'Corporate', 'Events']}
            value={category}
            onChange={change}
          />
        </div>
        {filtered.length ? (
          <div className="card-grid">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="quote-card">
            <h2>No projects in this category yet</h2>
            <p>Try another filter or check back soon.</p>
          </div>
        )}
      </main>
    </>
  );
}
