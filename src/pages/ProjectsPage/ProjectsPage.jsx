/*
 * ProjectsPage.jsx
 * ──────────────────────────────────────────────────────────────
 * Serves two roles via the URL:
 *   /projects            → renders the grid/list of ProjectCards
 *   /projects/:projectId → renders ProjectDetails for that project
 *
 * The projects array is imported from a single data file so all
 * project info lives in one place.
 * ──────────────────────────────────────────────────────────────
 */

import "./ProjectsPage.css";
import { useParams } from "react-router-dom";
import FadeInSection from "../../utils/FadeInSection.jsx";
import ProjectCard from "../../components/ProjectCard/ProjectCard.jsx";
import ProjectDetails from "../../components/ProjectDetails/ProjectDetails.jsx";
import projects from "../../data/projects.js";

function ProjectsPage() {
  // If :projectId is in the URL, show the detail view for that project
  const { projectId } = useParams();

  if (projectId) {
    // Find the matching project by id
    const project = projects.find((p) => p.id === projectId);

    // Guard: project not found
    if (!project) {
      return (
        <div className="pp-not-found">
          <span className="pp-eyebrow">// 404</span>
          <h2>Project not found.</h2>
        </div>
      );
    }

    // Render the full detail page for the found project
    return <ProjectDetails {...project} />;
  }

  // ── Default: render the projects list/grid ──
  return (
    <div className="pp-container">

      {/* Page header */}
      <FadeInSection>
        <div className="pp-header">
          <span className="pp-eyebrow">// projects</span>
          <h2 className="pp-heading">
            A few things I've <span className="pp-accent">built.</span>
          </h2>
          <p className="pp-subtext">
            A collection of full stack web apps, CLI tools, and AI/Agentic system.
            Each one solved a real problem.
          </p>
        </div>
      </FadeInSection>

      {/* Projects grid – single column on mobile, multi-column on wider screens */}
      <div className="pp-grid">
        {projects.map((project) => (
          <FadeInSection key={project.id}>
            <ProjectCard
              id={project.id}
              projectName={project.projectName}
              shortDescription={project.shortDescription}
              mainScreenshot={project.mainScreenshot}
            />
          </FadeInSection>
        ))}
      </div>

    </div>
  );
}

export default ProjectsPage;
