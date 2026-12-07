import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import { FALLBACK_GITHUB_PROFILE, FALLBACK_GITHUB_REPOS } from "./data/portfolioData.js";
import { fetchGitHubPortfolioData, normalizeRepoProject } from "./services/githubApi.js";

const THEME_STORAGE_KEY = "venu_portfolio_theme";

function getInitialTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    return "light";
  }
  return "dark";
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [githubProfile, setGithubProfile] = useState(FALLBACK_GITHUB_PROFILE);
  const [projects, setProjects] = useState(() =>
    FALLBACK_GITHUB_REPOS.map((repo) => normalizeRepoProject(repo))
  );
  const [githubSource, setGithubSource] = useState("loading");
  const [isSyncingGithub, setIsSyncingGithub] = useState(true);
  const toastTimerRef = useRef(null);

  const notify = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 3000);
  }, []);

  const loadGithubData = useCallback(async ({ forceRefresh = false, showFeedback = false } = {}) => {
    setIsSyncingGithub(true);
    const result = await fetchGitHubPortfolioData({ forceRefresh });
    setGithubProfile(result.profile);
    setProjects(result.projects);
    setGithubSource(result.source);
    setIsSyncingGithub(false);

    if (showFeedback) {
      if (result.source === "live") {
        notify(`Synced ${result.projects.length} GitHub repositories`);
      } else {
        notify("Showing cached/offline repository snapshot");
      }
    }
  }, [notify]);

  useEffect(() => {
    loadGithubData();
  }, [loadGithubData]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if (!("IntersectionObserver" in window) || !sections.length) return undefined;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduced) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, [projects.length]);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      notify(`Switched to ${next} theme`);
      return next;
    });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        avatarUrl={githubProfile?.avatar_url}
      />

      <main id="main-content">
        <Hero githubProfile={githubProfile} projectCount={projects.length} />
        <About />
        <Skills />
        <Projects
          projects={projects}
          githubSource={githubSource}
          isSyncing={isSyncingGithub}
          onRefresh={() => loadGithubData({ forceRefresh: true, showFeedback: true })}
          onSelectProject={setSelectedProject}
        />
        <Education />
        <Contact onNotify={notify} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  );
}
