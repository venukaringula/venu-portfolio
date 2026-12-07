import { CERTIFICATION, EDUCATION, PROFILE } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-eyebrow">04 / CREDENTIALS</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
        </div>

        <div className="edu-cert-grid">
          <div className="glass-card reveal">
            <h3 className="card-section-title">Education</h3>
            <div className="timeline">
              {EDUCATION.map((item) => (
                <div className="timeline-item" key={item.degree}>
                  <div className="timeline-marker" />
                  <div className="timeline-body">
                    <div className="timeline-top">
                      <h4>{item.degree}</h4>
                      <span className="score-badge">{item.score}</span>
                    </div>
                    <p className="timeline-org">{item.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card cert-highlight reveal">
            <div className="cert-badge-row">
              <span className="tag tag-gold">{CERTIFICATION.badge}</span>
              <span className="mono cert-date">{CERTIFICATION.issued}</span>
            </div>

            <h3 className="cert-title">{CERTIFICATION.title}</h3>
            <p className="cert-issuer">{CERTIFICATION.issuer}</p>
            <p className="cert-desc">{CERTIFICATION.description}</p>

            <div className="cert-footer">
              <a
                href={CERTIFICATION.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>View Certificate</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Full Resume PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
