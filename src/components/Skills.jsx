import { useState } from "react";
import { SKILL_FILTERS, SKILL_GROUPS } from "../data/portfolioData";
import SkillIcon from "./SkillIcon.jsx";

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleGroups =
    activeFilter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === activeFilter);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-eyebrow">02 / TECHNICAL ARSENAL</span>
          <h2 className="section-title">Skills &amp; Technologies</h2>
          <p className="section-subtitle">
            Filter by domain to inspect my frontend, backend, database, AI, and core CS skills.
          </p>
        </div>

        <div className="filter-tabs reveal" role="tablist" aria-label="Skill category filter">
          {SKILL_FILTERS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab${isActive ? " active" : ""}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => (
            <article className="skill-card reveal is-visible" key={group.id}>
              <div className="skill-card-head">
                <span className="skill-icon">{group.icon}</span>
                <h3>{group.title}</h3>
              </div>
              <div className="pill-group">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={`pill skill-pill${item.accent ? " pill-accent" : ""}`}
                  >
                    <SkillIcon name={item.name} />
                    <span>{item.name}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
