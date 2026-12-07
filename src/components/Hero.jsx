import { HERO_STATS, PROFILE } from "../data/portfolioData";
import { calculateDaysAgo } from "../services/githubApi";

export default function Hero({ githubProfile, projectCount }) {
  const avatarUrl = githubProfile?.avatar_url || PROFILE.avatarFallback;
  const publicRepos = githubProfile?.public_repos ?? projectCount;
  const daysOnGitHub = calculateDaysAgo(githubProfile?.created_at);

  const profileMeta = [
    { label: "Primary Stack", value: "React.js & JS (ES6+)" },
    { label: "GitHub Repos", value: `${publicRepos} Public Repos` },
    { label: "Days on GitHub", value: `${daysOnGitHub} Days` },
    { label: "Location", value: PROFILE.location }
  ];

  return (
    <section id="home" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy reveal is-visible">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="hero-identity">
            <img
              src={avatarUrl}
              alt={`${PROFILE.name} profile photo`}
              className="hero-avatar"
              width="88"
              height="88"
              loading="eager"
            />
            <div>
              <h1 className="hero-title">
                Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
              </h1>
              <p className="hero-subtitle">{PROFILE.tagline}</p>
            </div>
          </div>

          <p className="hero-description">
            Entry-level Software Developer with <strong>300+ hours</strong> of hands-on coding
            experience and <strong>30+ DSA problems</strong> solved. I build responsive,
            user-friendly web applications using React.js, JavaScript (ES6+), REST APIs, and
            LocalStorage, backed by Python, Django, and SQL.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects ({publicRepos})</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href={PROFILE.resumePath}
              download="Venu_Karingula_Resume.pdf"
              className="btn btn-secondary"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="hero-socials" aria-label="Developer profiles">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
              </svg>
              <span>@{githubProfile?.login || "venukaringula"}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-chip"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <a href={`mailto:${PROFILE.email}`} className="social-chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <aside className="hero-card reveal is-visible" aria-label="Developer profile summary card">
          <div className="card-window-bar">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="window-title">api.github.com/users/{githubProfile?.login || "venukaringula"}</span>
          </div>

          <div className="profile-card-body">
            <div className="profile-header">
              <img
                src={avatarUrl}
                alt={`${PROFILE.name} GitHub avatar`}
                className="avatar-photo"
                width="54"
                height="54"
              />
              <div>
                <h2 className="profile-name">{PROFILE.name}</h2>
                <p className="profile-role">Software Developer • CCBP 4.0 Gold</p>
              </div>
              <span className="rank-badge">97% Gold</span>
            </div>

            <div className="stat-bars">
              {HERO_STATS.map((stat) => (
                <div className="stat-bar-item" key={stat.label}>
                  <div className="stat-bar-label">
                    <span>{stat.label}</span>
                    <span className="mono">{stat.value}</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className={`progress-fill${stat.accent ? ` ${stat.accent}` : ""}`}
                      style={{ width: `${stat.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="profile-meta-grid">
              {profileMeta.map((item) => (
                <div className="meta-box" key={item.label}>
                  <span className="meta-label">{item.label}</span>
                  <span className="meta-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
