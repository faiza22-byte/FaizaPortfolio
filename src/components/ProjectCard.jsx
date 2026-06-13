import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const cardRef = useRef(null);
  const [imgIndex, setImgIndex] = useState(0);

  const images = project?.images?.length ? project.images : null;

  // SAFE hover tilt (does NOT break grid)
  const handleMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `
      translateY(-6px)
      rotateX(${-y * 3}deg)
      rotateY(${x * 3}deg)
      scale(1.01)
    `;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.transform = `
      translateY(0px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  };

  const cycle = (dir, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!images) return;

    setImgIndex((i) => (i + dir + images.length) % images.length);
  };

  if (!project) return null;

  return (
    <div
      ref={cardRef}
      className="project-card"
      style={{ "--card-accent": project.color }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Link to={`/project/${project.id}`} className="project-card__link">

        <div className="project-card__media">
          <div className="project-card__media-inner">
            {images ? (
              <img src={images[imgIndex]} alt={project.name} />
            ) : (
              <div className="fallback">{project.name}</div>
            )}
          </div>

          {images?.length > 1 && (
            <>
              <button
                className="project-card__nav project-card__nav--prev"
                onClick={(e) => cycle(-1, e)}
              >
                ‹
              </button>

              <button
                className="project-card__nav project-card__nav--next"
                onClick={(e) => cycle(1, e)}
              >
                ›
              </button>
            </>
          )}
        </div>

        <div className="project-card__body">
          <div className="project-card__heading">
            <h3>{project.name}</h3>
            <span className="project-card__arrow">→</span>
          </div>

          <p className="project-card__tagline">{project.tagline}</p>

          <div className="project-card__tags">
            {project.tags?.map((t, i) => (
              <span key={i} className="project-card__tag">
                {t}
              </span>
            ))}
          </div>
        </div>

      </Link>
    </div>
  );
}