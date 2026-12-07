import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          &copy; {year} {PROFILE.name}. Built with React.js &amp; Vite.
        </p>
        <div className="footer-links">
          <a href="#home">Top</a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
