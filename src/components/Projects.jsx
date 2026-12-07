import { formatDaysLabel } from "../services/githubApi";

function ProjectPreview({ type, url, title, language }) {
  if (type === "movie") {
    return (
      <div className="project-preview preview-movie" aria-hidden="true">
        <div className="mockup-bar">
          <span />
          <span />
          <span />
          <span className="mockup-url">{url}</span>
        </div>
        <div className="mockup-body">
          <div className="mockup-search">Search movies via OMDb REST API...</div>
          <div className="mockup-cards">
            <div className="mockup-tile">
              <span className="tile-badge">OMDb</span>
            </div>
            <div className="mockup-tile">
              <span className="tile-badge">Saved ★</span>
            </div>
            <div className="mockup-tile">
              <span className="tile-badge">Details</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "attendance") {
    return (
      <div className="project-preview preview-attendance" aria-hidden="true">
        <div className="mockup-bar">
          <span />
          <span />
          <span />
          <span className="mockup-url">{url}</span>
        </div>
        <div className="mockup-body">
          <div className="mockup-row">
            <span>Student Records (CRUD)</span>
            <span className="row-pill">Present</span>
          </div>
          <div className="mockup-row">
            <span>React Hooks State</span>
            <span className="row-pill">Synced</span>
          </div>
          <div className="mockup-row">
            <span>LocalStorage Persistence</span>
            <span className="row-pill">Saved</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "focusboard") {
    return (
      <div className="project-preview preview-focusboard" aria-hidden="true">
        <div className="mockup-bar">
          <span />
          <span />
          <span />
          <span className="mockup-url">{url}</span>
        </div>
        <div className="mockup-body">
          <div className="mockup-row">
            <span>Task Board &amp; Focus Workflow</span>
            <span className="row-pill">React</span>
          </div>
          <div className="mockup-row">
            <span>Responsive Dashboard UI</span>
            <span className="row-pill">Active</span>
          </div>
          <div className="mockup-row">
            <span>Live Vercel Deployment</span>
            <span className="row-pill">Online</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview preview-generic" aria-hidden="true">
      <div className="mockup-bar">
        <span />
        <span />
        <span />
        <span className="mockup-url">{url}</span>
      </div>
      <div className="mockup-body">
        <div className="mockup-row">
          <span>{title}</span>
          <span className="row-pill">{language}</span>
        </div>
        <div className="mockup-row">
          <span>GitHub Repository</span>
          <span className="row-pill">Public</span>
        </div>
      </div>
    </div>
  );
}

function getSourceBadgeText(source, isSyncing) {
  if (isSyncing) return "Syncing with GitHub API...";
  if (source === "live") return "Live GitHub API Sync";
  if (source === "cache") return "GitHub API (Cached)";
  return "GitHub Snapshot";
}

export default function Projects({
  projects,
  githubSource,
  isSyncing,
  onRefresh,
  onSelectProject
}) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading section-heading-row reveal is-visible">
          <div>
            <span className="section-eyebrow">03 / DEPLOYED WORK &amp; GITHUB REPOS</span>
            <h2 className="section-title">All GitHub Projects ({projects.length})</h2>
            <p className="section-subtitle">
              Pulled dynamically from the GitHub API for{" "}
              <span className="mono">@venukaringula</span> with live deployment links and
              project age / update days.
            </p>
          </div>

          <div className="github-sync-bar">
            <span className={`sync-pill sync-${githubSource}`}>
              <span className="sync-dot" aria-hidden="true" />
              <span>{getSourceBadgeText(githubSource, isSyncing)}</span>
            </span>
            <button
              type="button"
              className="btn btn-sm btn-outline"
              onClick={onRefresh}
              disabled={isSyncing}
            >
              {isSyncing ? "Refreshing..." : "Refresh API"}
            </button>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal is-visible" key={project.id}>
              <ProjectPreview
                type={project.previewType}
                url={project.previewUrl}
                title={project.title}
                language={project.language}
              />

              <div className="project-content">
                <div className="project-top">
                  <h3>{project.title}</h3>
                  <span className="tag tag-emerald">{project.badge}</span>
                </div>

                {/* Project Days Metrics */}
                <div className="project-days-strip" aria-label="Project timeline in days">
                  <div className="days-chip">
                    <span className="days-label">Created</span>
                    <span className="days-value mono">
                      {formatDaysLabel(project.createdDaysAgo)}
                    </span>
                  </div>
                  <div className="days-chip">
                    <span className="days-label">Updated</span>
                    <span className="days-value mono">
                      {formatDaysLabel(project.updatedDaysAgo)}
                    </span>
                  </div>
                  <div className="days-chip">
                    <span className="days-label">Age</span>
                    <span className="days-value mono">
                      {project.createdDaysAgo} {project.createdDaysAgo === 1 ? "day" : "days"}
                    </span>
                  </div>
                </div>

                <div className="pill-group project-stack">
                  {project.stack.map((tech) => (
                    <span className="pill pill-sm" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="project-bullets">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary"
                    >
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-secondary"
                  >
                    GitHub Repo
                  </a>
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost"
                    onClick={() => onSelectProject(project)}
                  >
                    Architecture
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
