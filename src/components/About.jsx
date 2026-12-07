import { useEffect, useRef, useState } from "react";
import { CODING_EXPERIENCE, METRICS, SOFT_SKILLS } from "../data/portfolioData";

function AnimatedMetric({ target, suffix, label, shouldAnimate }) {
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!shouldAnimate) return;
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const duration = 700;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, target]);

  return (
    <div className="metric-card">
      <span className="metric-number">
        {displayValue}
        {suffix}
      </span>
      <span className="metric-label">{label}</span>
    </div>
  );
}

export default function About() {
  const metricsRef = useRef(null);
  const [animateMetrics, setAnimateMetrics] = useState(false);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setAnimateMetrics(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setAnimateMetrics(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-eyebrow">01 / ABOUT &amp; EXPERIENCE</span>
          <h2 className="section-title">Turning Fundamentals into Practical Web Apps</h2>
        </div>

        <div className="about-grid">
          <div className="glass-card about-narrative reveal">
            <h3>Professional Summary</h3>
            <p>
              I am an entry-level Software Developer based in Siddipet, Telangana, focused on
              crafting clean, responsive web applications with <strong>React.js</strong>,{" "}
              <strong>JavaScript (ES6+)</strong>, <strong>HTML5</strong>, and{" "}
              <strong>CSS3</strong>.
            </p>
            <p>
              Through structured training and <strong>300+ hours</strong> of hands-on coding
              practice, I have built practical applications featuring external REST API integration
              (Fetch API, async/await), React Hooks state management, and client-side persistence
              using LocalStorage. I also bring foundational knowledge of <strong>Python</strong>,{" "}
              <strong>Django</strong>, <strong>SQL</strong>, and <strong>Generative AI</strong>{" "}
              concepts.
            </p>

            <div className="soft-skills-block">
              <h4>Core Soft Skills</h4>
              <div className="pill-group">
                {SOFT_SKILLS.map((skill) => (
                  <span className="pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-right-col">
            <div className="metrics-grid reveal" ref={metricsRef}>
              {METRICS.map((metric) => (
                <AnimatedMetric
                  key={metric.label}
                  target={metric.target}
                  suffix={metric.suffix}
                  label={metric.label}
                  shouldAnimate={animateMetrics}
                />
              ))}
            </div>

            <div className="glass-card experience-card reveal">
              <div className="exp-header">
                <h3>Coding Experience</h3>
                <span className="tag tag-cyan">Hands-On Practice</span>
              </div>
              <ul className="check-list">
                {CODING_EXPERIENCE.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
