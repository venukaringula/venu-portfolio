export default function SkillIcon({ name }) {
  switch (name) {
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2c-2.9 0-2.7 1.3-2.7 1.3v1.4h2.8v.4H8.1S5 4.7 5 7.9s2.7 3.1 2.7 3.1h1.6V9.4s-.1-1.9 1.9-1.9h3.3s1.8 0 1.8-1.8V3.7S16.6 2 11.9 2Zm-1.5 1.1a.55.55 0 1 1 0 1.1.55.55 0 0 1 0-1.1Z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c2.9 0 2.7-1.3 2.7-1.3v-1.4H12v-.4h3.9s3.1.4 3.1-2.8-2.7-3.1-2.7-3.1h-1.6v1.6s.1 1.9-1.9 1.9H9.5s-1.8 0-1.8 1.8v2S7.4 22 12.1 22Zm1.5-1.1a.55.55 0 1 1 0-1.1.55.55 0 0 1 0 1.1Z"
          />
        </svg>
      );

    case "JavaScript (ES6+)":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M10.8 16.9c0 1.6-.9 2.4-2.3 2.4-.9 0-1.6-.4-2-.9l1.1-.8c.2.3.5.5.9.5.5 0 .8-.2.8-.9v-4.9h1.5v4.6Zm2.2.8c.4.6 1 1 1.9 1 .8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.2-1.3-2.2-2.7 0-1.3 1-2.3 2.6-2.3 1.1 0 1.9.4 2.5 1.4l-1.3.9c-.3-.5-.6-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.1 1.1l.5.2c1.6.7 2.5 1.4 2.5 2.9 0 1.6-1.3 2.5-3 2.5-1.6 0-2.7-.8-3.2-1.8l1.3-.8Z"
          />
        </svg>
      );

    case "SQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );

    case "React.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="skill-pill-svg" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );

    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <path fill="#E34F26" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" />
          <path fill="#FFFFFF" d="M12 6.8H7.7l.2 2.2H12v2H8.1l.2 2.1H12v2.2l-3.1-.9-.2-2h-1.9l.3 3.6L12 17.4l4.9-1.4.6-6.2H12V9h4.6l.2-2.2H12Z" />
        </svg>
      );

    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <path fill="#1572B6" d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" />
          <path fill="#FFFFFF" d="M7.6 6.8h8.8l-.2 2.1h-4.4l-.1 1.4h4.3l-.5 5.4L12 17l-3.5-1.1-.2-2.4h2l.1 1.1 1.6.5 1.6-.5.2-2.1H8.1l.2-2.1h3.5l.1-1.5H7.8l-.2-2.1Z" />
        </svg>
      );

    case "Responsive Web Design":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <rect x="2" y="4" width="14" height="11" rx="2" />
          <path d="M6 19h6" />
          <rect x="17" y="8" width="5" height="11" rx="1.2" />
        </svg>
      );

    case "Django":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#092E20" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#44B78B"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="monospace"
          >
            dj
          </text>
        </svg>
      );

    case "REST APIs":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M8.3 10.9 15.7 7.1M8.3 13.1l7.4 3.8" />
        </svg>
      );

    case "Fetch API & async/await":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      );

    case "CRUD Operations":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
        </svg>
      );

    case "Database Joins":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <circle cx="9.5" cy="12" r="5.5" />
          <circle cx="14.5" cy="12" r="5.5" />
        </svg>
      );

    case "LocalStorage":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#FBBF24" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <path d="M4 7V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2" />
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M9 13h6" />
        </svg>
      );

    case "Object-Oriented Programming":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <path d="m12 2 8 4.5v11L12 22l-8-4.5v-11L12 2Z" />
          <path d="M12 22v-9.5M20 6.5l-8 6-8-6" />
        </svg>
      );

    case "Data Structures & Algorithms":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="6" cy="17" r="2.2" />
          <circle cx="18" cy="17" r="2.2" />
          <path d="M10.8 6.8 7.2 15M13.2 6.8 16.8 15M8.2 17h7.6" />
        </svg>
      );

    case "Generative AI Fundamentals":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#FBBF24" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
          <path d="M19 16v4M17 18h4" />
        </svg>
      );

    case "Artificial Intelligence Concepts":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#818CF8" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      );

    case "Git & GitHub":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="9" r="2.2" />
          <path d="M6 8.2v7.6M8.2 18c4.5 0 9.8-2.5 9.8-6.8" />
        </svg>
      );

    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <path
            fill="#007ACC"
            d="m17.5 2.5-8.9 8.1-3.9-3-1.7.9v7l1.7.9 3.9-3 8.9 8.1 3.5-1.7V4.2l-3.5-1.7Zm0 4.4v10.2l-5.6-5.1 5.6-5.1Z"
          />
        </svg>
      );

    case "Vite":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <path fill="#646CFF" d="M21 4.5 12.4 20a.6.6 0 0 1-1 0L3 4.5a.6.6 0 0 1 .7-.9l8.3 2.1 8.3-2.1a.6.6 0 0 1 .7.9Z" />
          <path fill="#FFD62E" d="m15.2 2.2-5 1 .4 6.2 2.4-.6-.7 3.8 2.1-.6-.9 4.5 4.4-7.1-2.5.6 1.2-4.6-1.4-3.2Z" />
        </svg>
      );

    case "NPM":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <rect x="2" y="6" width="20" height="12" rx="2" fill="#CB3837" />
          <path fill="#FFFFFF" d="M5.5 9v6h2.2v-4.2h1.5V15h1.5V9H5.5Zm6.2 0v7h2.1v-1.2h2.2V9h-4.3Zm2.1 1.6h.8v2.8h-.8v-2.8Zm3.2-1.6v6h2v-4.2h.9V15h.9v-4.2h.9V15h1V9H17Z" />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className="skill-pill-svg" aria-hidden="true">
          <path fill="currentColor" d="M12 4 21 19.5H3L12 4Z" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="skill-pill-svg" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}
