import React from 'react';
import { TIMELINE } from '../data/portfolio';

export const TimelineWave: React.FC = () => {
  return (
    <section className="timeline-section" id="journey">
      <div className="section-heading">
        <span className="category-chip">Experience &amp; Education</span>
        <h2>Journey Wave</h2>
      </div>

      <div className="timeline-track">
        {TIMELINE.map((entry) => (
          <div key={entry.id} className="timeline-item">
            <span className="timeline-node" aria-hidden="true" />
            <article className="liquid-card timeline-card">
              <div className="card-top">
                <span className="category-chip">{entry.period}</span>
                <span className="metric-tag">{entry.org}</span>
              </div>

              <div className="card-body">
                <h3>{entry.role}</h3>
                <p className="card-desc">{entry.summary}</p>
              </div>

              <div className="tech-row">
                {entry.tags.map((tag) => (
                  <span key={tag} className="tech-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};
