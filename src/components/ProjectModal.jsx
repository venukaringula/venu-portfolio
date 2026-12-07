import { useEffect, useRef } from "react";
import { formatDaysLabel } from "../services/githubApi";

function formatShortDate(iso) {
  if (!iso) return "N/A";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "N/A";
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <span className="section-eyebrow">{project.eyebrow}</span>
            <h3 id="modal-title">{project.title}</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <p>{project.summary}</p>

          <div className="modal-timeline-grid">
            <div className="meta-box">
              <span className="meta-label">Created</span>
              <span className="meta-value">
                {formatShortDate(project.createdAt)} ({formatDaysLabel(project.createdDaysAgo)})
              </span>
            </div>
            <div className="meta-box">
              <span className="meta-label">Last Updated</span>
              <span className="meta-value">
                {formatShortDate(project.updatedAt)} ({formatDaysLabel(project.updatedDaysAgo)})
              </span>
            </div>
            <div className="meta-box">
              <span className="meta-label">Build Span</span>
              <span className="meta-value">
                {project.activeSpanDays} {project.activeSpanDays === 1 ? "day" : "days"}
              </span>
            </div>
            <div className="meta-box">
              <span className="meta-label">Primary Language</span>
              <span className="meta-value">{project.language}</span>
            </div>
          </div>

          <h4>Key Implementation Highlights</h4>
          <ul className="check-list">
            {project.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4>Technology Stack</h4>
          <div className="pill-group">
            {project.modalStack.map((tech) => (
              <span className="pill pill-accent pill-sm" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Open Live Demo
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            View GitHub Repository
          </a>
        </div>
      </div>
    </div>
  );
}
