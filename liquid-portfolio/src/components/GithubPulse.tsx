import React, { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, GitBranch, Star, Users } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface GitHubProfile {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

export const GitHubPulse: React.FC = () => {
  const [stats, setStats] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=4`,
            { signal: controller.signal }
          ),
        ]);

        if (userRes.ok) {
          setStats((await userRes.json()) as GitHubProfile);
        }
        if (repoRes.ok) {
          setRepos((await repoRes.json()) as GitHubRepo[]);
        }
      } catch {
        // Silently degrade to fallback UI if offline or rate-limited
      } finally {
        setLoading(false);
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, []);

  return (
    <section className="github-section" id="github">
      <div className="section-heading">
        <span className="category-chip">Live Telemetry</span>
        <h2>GitHub Pulse — @{PROFILE.handle}</h2>
      </div>

      <div className="github-grid">
        {/* Profile Summary Glass Tile */}
        <div className="liquid-card github-summary">
          <div className="gh-profile-head">
            {stats?.avatar_url ? (
              <img src={stats.avatar_url} alt={PROFILE.handle} className="gh-avatar" />
            ) : (
              <div className="gh-avatar placeholder">JK</div>
            )}
            <div>
              <h3>@{PROFILE.handle}</h3>
              <p className="card-subtitle">Active Systems & Full-Stack Repos</p>
            </div>
          </div>

          <div className="gh-metrics-row">
            <div className="gh-stat">
              <FolderGit2 size={16} />
              <strong>{stats ? stats.public_repos : '—'}</strong>
              <span>Repos</span>
            </div>
            <div className="gh-stat">
              <Users size={16} />
              <strong>{stats ? stats.followers : '—'}</strong>
              <span>Followers</span>
            </div>
            <div className="gh-stat">
              <GitBranch size={16} />
              <strong>{stats ? stats.following : '—'}</strong>
              <span>Following</span>
            </div>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="liquid-cta gh-btn"
          >
            View GitHub Profile <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Latest Repositories Feed */}
        <div className="gh-repo-list">
          {loading && <div className="liquid-card">Syncing repositories from GitHub...</div>}

          {!loading && repos.length === 0 && (
            <div className="liquid-card">
              <p className="card-desc">
                Public repository feed is currently cached or rate-limited. Visit{' '}
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-link">
                  github.com/{PROFILE.handle}
                </a>{' '}
                directly.
              </p>
            </div>
          )}

          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="liquid-card gh-repo-card"
            >
              <div className="card-top">
                <h4>{repo.name}</h4>
                <span className="metric-tag">
                  <Star size={13} /> {repo.stargazers_count}
                </span>
              </div>
              <p className="card-desc">
                {repo.description || 'Active repository under jitendra-io.'}
              </p>
              <div className="card-footer">
                <span className="tech-pill">{repo.language || 'Code'}</span>
                <span className="inspect-hint">
                  Open <ArrowUpRight size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};