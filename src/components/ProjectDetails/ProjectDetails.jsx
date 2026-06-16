/*
 * ProjectDetails.jsx
 * ──────────────────────────────────────────────────────────────
 * Full detail page for a single project.
 * Receives the project object as a prop from ProjectsPage,
 * which looks up the right entry from the projects data array
 * using the :projectId URL param.
 *
 * Props (the full project object):
 *   projectName, mainScreenshot, screenshot1, screenshot2,
 *   githubLink, projectWebsite (optional),
 *   problem, solution, technologies[]
 * ──────────────────────────────────────────────────────────────
 */

import "./ProjectDetails.css";
import { useNavigate } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";
// ADDED: ImageZoom wrapper — clicking any screenshot expands it fullscreen
import ImageZoom from "../ImageZoom/ImageZoom.jsx";

function ProjectDetails({
  projectName,
  mainScreenshot,
  screenshot1,
  screenshot2,
  githubLink,
  projectWebsite, // optional — conditional rendering used below
  problem,
  solution,
  technologies,
}) {
  const navigate = useNavigate();

  return (
    <div className="pd-container">

      {/* ── Back button ── */}
      <button className="pd-back" onClick={() => navigate("/projects")}>
        <FaArrowLeft size={13} /> Back to Projects
      </button>

      {/* ── Project title ── */}
      <h2 className="pd-title">{projectName}</h2>

      {/* ════ SCREENSHOT GALLERY (3 image slots) ════ */}
      <div className="pd-gallery">

        {/* Slot 1 – main / hero screenshot — ADDED: wrapped in ImageZoom */}
        <div className="pd-img-wrap pd-img-main">
          <ImageZoom>
            <img src={mainScreenshot} alt={`${projectName} main screenshot`} className="pd-img" />
          </ImageZoom>
        </div>

        {/* Slot 2 — ADDED: wrapped in ImageZoom */}
        {screenshot2 && (<div className="pd-img-wrap pd-img-secondary">
          <ImageZoom>
            <img src={screenshot1} alt={`${projectName} screenshot 2`} className="pd-img" />
          </ImageZoom>
        </div>)}

        {/* Slot 3 — ADDED: wrapped in ImageZoom */}
        {screenshot2 && (<div className="pd-img-wrap pd-img-secondary">
          <ImageZoom>
            <img src={screenshot2} alt={`${projectName} screenshot 3`} className="pd-img" />
          </ImageZoom>
        </div>)}

      </div>

      {/* ════ DETAIL CONTENT ════ */}
      <div className="pd-content">

        {/* ── Problem ── */}
        <section className="pd-section">
          <h3 className="pd-subheader">
            <span className="pd-subheader-num">01</span> Problem
          </h3>
          <div className="pd-section-body">
            <p>{problem}</p>
          </div>
        </section>

        {/* ── Solution ── */}
        <section className="pd-section">
          <h3 className="pd-subheader">
            <span className="pd-subheader-num">02</span> Solution
          </h3>
          <div className="pd-section-body">
            <p>{solution}</p>
          </div>
        </section>

        {/* ── Technologies Used ── */}
        <section className="pd-section">
          <h3 className="pd-subheader">
            <span className="pd-subheader-num">03</span> Technologies Used
          </h3>
          <div className="pd-section-body">
            <div className="pd-tech-tags">
              {technologies.map((tech) => (
                <span key={tech} className="pd-tag">{tech}</span>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* ════ ACTION LINKS (bottom of page) ════ */}
      <div className="pd-links">

        {/* GitHub link – always shown */}
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="pd-link pd-link-github"
        >
          <FaGithub size={16} /> Github
        </a>

        {/* Visit link – only shown when projectWebsite exists */}
        {projectWebsite && (
          <a
            href={projectWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="pd-link pd-link-visit"
          >
            <FaExternalLinkAlt size={13} /> Visit
          </a>
        )}

      </div>

    </div>
  );
}

export default ProjectDetails;
