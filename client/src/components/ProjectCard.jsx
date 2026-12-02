import { Link } from 'react-router-dom';
import LazyImage from './LazyImage.jsx';

export default function ProjectCard({ project, index = 0 }) {
  const coverSrc = project.cover || project.gallery?.[0] || '/images/hero-wedding.jpg';
  return (
    <Link
      className="project-card"
      to={`/projects/${project.slug}`}
      data-reveal=""
      style={{ '--delay': `${Math.min(index, 5) * 70}ms` }}
    >
      <div className="project-card-media">
        <LazyImage
          src={coverSrc}
          slides={project.gallery?.length > 1 ? project.gallery : undefined}
          caption={project.caption || project.title}
          alt={`${project.title} — ${project.category} at ${project.venue}`}
        />
        <span className="project-card-tag">{project.category}</span>
      </div>
      <div className="copy">
        <div className="project-card-meta">
          <span>{project.venue}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <span className="project-card-link">
          View story <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
