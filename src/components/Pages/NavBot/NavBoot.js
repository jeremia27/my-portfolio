import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './NavBot.css';

const NAV_ITEMS = [
  { id: 'about', index: '01.', label: 'ABOUT_ME' },
  { id: 'experience', index: '02.', label: 'EXPERIENCE_LOG' },
  { id: 'project', index: '03.', label: 'PROJECTS_RECON' },
  { id: 'contact', index: '04.', label: 'CONTACT_NODE' },
];

function NavBot() {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Navbar collapseOnSelect expand="lg" sticky="top" variant="dark" className="hacker-navbar">
      <Container>
        <Navbar.Brand
          href="#home"
          className="hacker-brand"
          onClick={(e) => scrollToSection(e, 'home')}
        >
          <span>&gt;</span> JEREMIA.EXE
          <span className="brand-cursor" aria-hidden="true" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="responsive-navbar-nav" />

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            {NAV_ITEMS.map((item) => (
              <Nav.Link
                key={item.id}
                href={`#${item.id}`}
                className="hacker-nav-link"
                onClick={(e) => scrollToSection(e, item.id)}
              >
                <span className="nav-index">{item.index}</span>
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBot;
