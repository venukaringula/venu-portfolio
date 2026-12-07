import {
  FALLBACK_GITHUB_PROFILE,
  FALLBACK_GITHUB_REPOS,
  GITHUB_USERNAME,
  PROJECT_OVERRIDES
} from "../data/portfolioData.js";

const CACHE_KEY = `venu_github_cache_${GITHUB_USERNAME}`;
const CACHE_TTL_MS = 5 * 60 * 1000;
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateDaysAgo(isoDate, nowMs = Date.now()) {
  if (!isoDate) return 0;
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.floor((nowMs - parsed) / MS_PER_DAY));
}

export function calculateSpanDays(startIso, endIso) {
  if (!startIso || !endIso) return 1;
  const start = Date.parse(startIso);
  const end = Date.parse(endIso);
  if (Number.isNaN(start) || Number.isNaN(end)) return 1;
  return Math.max(1, Math.ceil((end - start) / MS_PER_DAY));
}

export function formatDaysLabel(days) {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

function formatRepoTitle(repoName) {
  return repoName
    .replace(/[-_]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function normalizeRepoProject(repo, nowMs = Date.now()) {
  const override = PROJECT_OVERRIDES[repo.name] || {};
  const createdDaysAgo = calculateDaysAgo(repo.created_at, nowMs);
  const updatedDaysAgo = calculateDaysAgo(repo.updated_at || repo.pushed_at, nowMs);
  const pushedDaysAgo = calculateDaysAgo(repo.pushed_at || repo.updated_at, nowMs);
  const activeSpanDays = calculateSpanDays(repo.created_at, repo.pushed_at || repo.updated_at);

  const liveUrl = override.liveUrl || (repo.homepage ? repo.homepage.trim() : "");
  const title = override.title || formatRepoTitle(repo.name);
  const description =
    override.summary ||
    repo.description ||
    `Open-source ${repo.language || "software"} project built by Venu Karingula.`;

  const defaultStack = [repo.language, "GitHub", liveUrl ? "Vercel" : null].filter(Boolean);
  const stack = override.stack || defaultStack;
  const bullets =
    override.bullets ||
    [
      repo.description || `Built and published ${title} on GitHub.`,
      repo.language ? `Primary implementation language: ${repo.language}.` : null,
      liveUrl ? `Deployed live at ${liveUrl.replace(/^https?:\/\//, "")}.` : null
    ].filter(Boolean);

  return {
    id: repo.name,
    repoName: repo.name,
    title,
    badge: liveUrl ? "Live on Vercel" : repo.language || "GitHub Repo",
    eyebrow: override.eyebrow || `${(repo.language || "WEB").toUpperCase()} • GITHUB API`,
    previewType: override.previewType || "generic",
    previewUrl: (liveUrl || repo.html_url).replace(/^https?:\/\//, ""),
    stack,
    modalStack: override.modalStack || stack,
    summary: description,
    bullets,
    liveUrl,
    repoUrl: repo.html_url,
    language: repo.language || "JavaScript",
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
    pushedAt: repo.pushed_at,
    createdDaysAgo,
    updatedDaysAgo,
    pushedDaysAgo,
    activeSpanDays
  };
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(profile, repos) {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        profile,
        repos
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGitHubPortfolioData({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = readCache();
    if (cached) {
      return {
        profile: cached.profile,
        projects: cached.repos.map((r) => normalizeRepoProject(r)),
        source: "cache"
      };
    }
  }

  try {
    const headers = { Accept: "application/vnd.github+json" };
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
        headers
      })
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API returned ${userRes.status}/${reposRes.status}`);
    }

    const userJson = await userRes.json();
    const reposJson = await reposRes.json();

    const nonForkRepos = Array.isArray(reposJson)
      ? reposJson
          .filter((repo) => !repo.fork)
          .sort((a, b) => Date.parse(b.pushed_at || b.updated_at) - Date.parse(a.pushed_at || a.updated_at))
      : FALLBACK_GITHUB_REPOS;

    writeCache(userJson, nonForkRepos);

    return {
      profile: userJson,
      projects: nonForkRepos.map((r) => normalizeRepoProject(r)),
      source: "live"
    };
  } catch {
    return {
      profile: FALLBACK_GITHUB_PROFILE,
      projects: FALLBACK_GITHUB_REPOS.map((r) => normalizeRepoProject(r)),
      source: "fallback"
    };
  }
}
