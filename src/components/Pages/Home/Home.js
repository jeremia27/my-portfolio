import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import HackerAvatar from './HackerAvatar';
import './Home.css';

const ROLES = [
  'FULLSTACK_SOFTWARE_ENGINEER',
  'APPLICATION_ENGINEER_JAVA',
  'FRONTEND_DEVELOPER_REACTJS',
  'CYBERSECURITY_ENTHUSIAST',
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 45 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className="hero-section">
      <Container>
        <div className="hero-grid">
          <div className="hero-content">
            <div className="status-badge">
              <span className="status-dot" />
              STATUS: SECURE // RECON_MODE: ACTIVE
            </div>

            <p className="hero-prompt">root@jeremia:~# whoami</p>
            <h1 className="hero-name">JEREMIA SIBARANI</h1>

            <div className="hero-role-wrapper">
              <span>&gt;_</span>
              <span>
                {displayText}
                <span className="typing-cursor" aria-hidden="true" />
              </span>
            </div>

            <p className="hero-summary">
              Building bulletproof web applications and enterprise software architectures with
              Java, Spring Boot, and React.js — focused on secure development, clean modular code,
              performance, and robust L2 operational support.
            </p>

            <div className="hero-actions">
              <a href="#project" className="hacker-btn-primary">
                [ ACCESS_PROJECTS ]
              </a>
              <a href="#contact" className="hacker-btn-outline">
                [ RECON_CONTACT ]
              </a>
            </div>
          </div>

          <HackerAvatar />
        </div>
      </Container>
    </section>
  );
}
