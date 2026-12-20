import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./About.css";

const TECH_STACK = [
  "Java / Spring Boot",
  "React.js",
  "JavaScript (ES6+)",
  "REST API",
  "L2 Application Support",
  "Log Analysis & RCA",
  "SQL & Data Validation",
];

export default function About() {
  return (
    <section id="about" className="hacker-section">
      <Container>
        <div className="section-header">
          <span className="section-tag">01 // WHOAMI</span>
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="section-divider" />
        </div>

        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="t-dot red" />
                  <span className="t-dot yellow" />
                  <span className="t-dot green" />
                </div>
                <div className="terminal-title">root@jeremia: ~/profile</div>
                <div style={{ width: 48 }} />
              </div>

              <div className="terminal-body">
                <div className="terminal-cmd">
                  root@jeremia:~/profile# cat about_me.txt
                </div>

                <p className="about-bio">
                  Hello! My name is <strong>Jeremia Sibarani</strong>. I hold a{" "}
                  <strong>D3 in Computer Technology</strong> from{" "}
                  <strong>Del Institute of Technology</strong> and a{" "}
                  <strong>
                    Bachelor&apos;s degree (S1) in Information Systems
                  </strong>{" "}
                  from <strong>Perbanas Institute</strong>. Currently, I am
                  passionately embarking on a journey in the world of software
                  engineering and web development — combining frontend
                  craftsmanship in React.js with enterprise Java application
                  engineering and L2 production support.
                </p>

                <div className="about-stats-grid">
                  <div className="stat-box">
                    <div className="stat-label">&gt; Education</div>
                    <div className="stat-value">
                      D3 Computer Technology — Del Institute of Technology
                    </div>
                    <div className="stat-value">
                      S1 Information System — Perbanas Institute
                    </div>
                  </div>
                  <div className="stat-box">
                    <div className="stat-label">&gt; Current Role</div>
                    <div className="stat-value">
                      Application Engineer Java @ AIA Financial
                    </div>
                  </div>
                  <div className="stat-box">
                    <div className="stat-label">&gt; Experience</div>
                    <div className="stat-value">
                      3+ Years in Fullstack, Frontend &amp; Enterprise Support
                    </div>
                  </div>
                </div>

                <div className="terminal-cmd skills-command">
                  root@jeremia:~/profile# ls -la ./skills
                </div>
                <div className="tech-stack-list">
                  {TECH_STACK.map((skill) => (
                    <span key={skill} className="tech-pill">
                      [{skill}]
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
