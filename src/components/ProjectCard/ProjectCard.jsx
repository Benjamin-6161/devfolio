/*
 * ProjectCard.jsx
 * ──────────────────────────────────────────────────────────────
 * Displays a brief overview of a single project inside ProjectsPage.
 *
 * Props (all come from the projects data array):
 *   id              – project slug, used to build the details URL
 *   projectName     – title shown on the card
 *   shortDescription– one-liner summary
 *   mainScreenshot  – hero image src
 * ──────────────────────────────────────────────────────────────
 */

import "./ProjectCard.css";
import { useNavigate } from "react-router-dom";

function ProjectCard({ id, projectName, shortDescription, mainScreenshot }) {
  const navigate = useNavigate();

  const handleDetails = () => {
    navigate(`/projects/${id}`);
  };

  return (
    <article className="project-card" onClick={handleDetails} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleDetails()}
      aria-label={`View details for ${projectName}`}>

      {/* ── Screenshot ── */}
      <div className="pc-image-wrapper">
        <img
          className="pc-image"
          src={mainScreenshot}
          alt={`${projectName} screenshot`}
          loading="lazy"
        />
        <div className="pc-image-overlay" />
      </div>

      {/* ── Card body ── */}
      <div className="pc-body">
        <h3 className="pc-title">{projectName}</h3>
        <p className="pc-desc">{shortDescription}</p>

        {/* ── Details link ── */}
        <button
          className="pc-details-btn"
          onClick={(e) => { e.stopPropagation(); handleDetails(); }}
          aria-label={`Details for ${projectName}`}
        >
          Details <span className="pc-arrow">→</span>
        </button>
      </div>

    </article>
  );
}

export default ProjectCard;
