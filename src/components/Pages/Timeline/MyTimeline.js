import React from 'react';
import { Container } from 'react-bootstrap';
import './MyTimeline.css';

const EXPERIENCES = [
  {
    company: 'AIA Financial',
    role: 'Application Engineer Java',
    period: 'Mar 2024 - Present',
    current: true,
  },
  {
    company: 'TOG Indonesia',
    role: 'Fullstack Developer',
    period: 'Jan 2024 - Feb 2024',
    current: false,
  },
  {
    company: 'TOG Indonesia',
    role: 'Frontend Developer',
    period: 'Nov 2022 - Dec 2023',
    current: false,
  },
  {
    company: 'Bitozen Technology',
    role: 'Fullstack Developer',
    period: 'Jun 2021 - Oct 2022',
    current: false,
  },
  {
    company: 'Bootcamp Java',
    role: 'Java Software Engineering Trainee',
    period: 'Feb 2021',
    current: false,
  },
];

export default function MyTimeline() {
  return (
    <section id="experience" className="hacker-section">
      <Container>
        <div className="section-header">
          <span className="section-tag">02 // EXPERIENCE_LOG</span>
          <h2 className="section-title">
            Work <span>Experience</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="hacker-timeline">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={`${exp.company}-${idx}`}
              className={`timeline-entry ${exp.current ? 'is-current' : ''}`}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-meta">
                  <h3 className="timeline-company">{exp.company}</h3>
                  <span className="timeline-date">[{exp.period}]</span>
                </div>
                <p className="timeline-role">&gt; {exp.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
