import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import LazyImage from '../components/LazyImage.jsx';
import SEO from '../components/SEO.jsx';
import { api } from '../api/client.js';
import { fallbackProjects } from '../data/fallbackProjects.js';
export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  useEffect(() => {
    api
      .get(`/projects/${slug}`)
      .then((data) =>
        setProject(data || fallbackProjects.find((item) => item.slug === slug) || null),
      )
      .catch(() => setProject(fallbackProjects.find((item) => item.slug === slug) || null));
  }, [slug]);
  if (!project)
    return (
      <main id="content" className="container section">
        <h1>Project not found</h1>
        <Link className="btn btn-outline" to="/projects">
          Back to projects
        </Link>
      </main>
    );
  return (
    <>
      <SEO
        title={`${project.title} | Nuru Studio`}
        description={`${project.title}, ${project.category.toLowerCase()} photography at ${project.venue}.`}
      />
      <main id="content" className="container section">
        <LazyImage
          src={project.cover || project.gallery?.[0]}
          slides={project.gallery?.length > 1 ? project.gallery : undefined}
          caption={project.caption}
          alt={`${project.title} photography hero`}
          width={1200}
          height={700}
        />
        <section className="detail-head section">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
          </div>
          <div>
            <p>
              <strong>Year:</strong> {project.year}
            </p>
            <p>
              <strong>Venue:</strong> {project.venue}
            </p>
          </div>
        </section>
        <p className="detail-story">{project.story}</p>
        <div className="gallery-grid section">
          {(project.gallery && project.gallery.length ? project.gallery : [project.cover])
            .slice(0, 6)
            .map((src, index) => (
              <LazyImage
                key={`${project.id}-${index}`}
                src={src}
                caption={`${project.title} ${index + 1}`}
                alt={`Gallery image ${index + 1} from ${project.title}`}
              />
            ))}
        </div>
        <section className="cta-band">
          <div>
            <p className="eyebrow">Available for your date</p>
            <h2>Let’s tell your story</h2>
          </div>
          <Link className="btn btn-primary" to="/contact#availability">
            Check my date
          </Link>
        </section>
      </main>
    </>
  );
}
