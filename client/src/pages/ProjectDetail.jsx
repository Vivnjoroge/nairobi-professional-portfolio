import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import LazyImage from '../components/LazyImage.jsx';
import SEO from '../components/SEO.jsx';
import { api } from '../api/client.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [activeIdx, setActiveIdx] = useState(-1);

  useEffect(() => {
    setActiveIdx(-1);
    api
      .get(`/projects/${slug}`)
      .then(setProject)
      .catch(() => setProject(null));
  }, [slug]);

  const gallery =
    project?.gallery?.filter(Boolean).length > 0
      ? project.gallery.filter(Boolean)
      : project?.cover
        ? [project.cover]
        : [];

  useEffect(() => {
    if (activeIdx < 0 || !gallery.length) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(-1);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, gallery.length]);

  if (!project) {
    return (
      <main id="content" className="container section">
        <h1>Project not found</h1>
        <Link className="btn btn-outline" to="/projects">
          Back to projects
        </Link>
      </main>
    );
  }

  const heroSrc = project.cover || gallery[0] || '/images/hero-wedding.jpg';

  return (
    <>
      <SEO
        title={`${project.title} | Nuru Studio`}
        description={`${project.title}, ${project.category ? project.category.toLowerCase() : ''} photography at ${project.venue}.`}
      />
      <main id="content" className="container section">
        <div data-reveal="">
          <LazyImage
            src={heroSrc}
            caption={project.caption || project.title}
            alt={`${project.title} photography hero`}
            width={1200}
            height={700}
            eager
            onClick={gallery.length ? () => setActiveIdx(0) : undefined}
          />
        </div>

        <section className="detail-head section" data-reveal="">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
          </div>
          <div className="detail-meta-card">
            <p>
              <strong>Year:</strong> {project.year}
            </p>
            <p>
              <strong>Venue:</strong> {project.venue}
            </p>
          </div>
        </section>

        <p className="detail-story" data-reveal="">
          {project.story}
        </p>

        <div className="gallery-grid section">
          {gallery.map((imgSrc, idx) => (
            <div
              key={`${imgSrc}-${idx}`}
              className="gallery-item"
              data-reveal=""
              style={{ '--delay': `${idx * 65}ms` }}
            >
              <LazyImage
                src={imgSrc}
                caption={`Frame ${String(idx + 1).padStart(2, '0')}`}
                alt={`Gallery image ${idx + 1} from ${project.title}`}
                onClick={() => setActiveIdx(idx)}
              />
            </div>
          ))}
        </div>

        <section className="cta-band" data-reveal="">
          <div>
            <p className="eyebrow">Available for your date</p>
            <h2>Let’s tell your story</h2>
          </div>
          <Link className="btn btn-primary" to="/contact#availability">
            Check my date
          </Link>
        </section>
      </main>

      {activeIdx >= 0 && gallery[activeIdx] && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} gallery photo ${activeIdx + 1} of ${gallery.length}`}
          onClick={() => setActiveIdx(-1)}
        >
          <button
            className="lightbox-close"
            onClick={() => setActiveIdx(-1)}
            aria-label="Close gallery"
          >
            ✕
          </button>
          {gallery.length > 1 && (
            <button
              className="lightbox-nav prev"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((activeIdx - 1 + gallery.length) % gallery.length);
              }}
              aria-label="Previous photo"
            >
              ‹
            </button>
          )}
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <img
              src={gallery[activeIdx]}
              alt={`${project.title} — photo ${activeIdx + 1}`}
            />
            <div className="lightbox-caption">
              <span>{project.title}</span>
              <span>
                {activeIdx + 1} / {gallery.length}
              </span>
            </div>
          </div>
          {gallery.length > 1 && (
            <button
              className="lightbox-nav next"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((activeIdx + 1) % gallery.length);
              }}
              aria-label="Next photo"
            >
              ›
            </button>
          )}
        </div>
      )}
    </>
  );
}
