import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import togi from '../../Assets/togi.PNG';
import './Experience.css';

const PROJECTS = [
  {
    id: 1,
    title: 'Human Management System',
    client: 'Bank Artha Graha Internasional',
    description: 'Enterprise human resource management system developed using Backend Java.',
    image:
      'https://4.bp.blogspot.com/-ou-a_Aa1t7A/W6IhNc3Q0gI/AAAAAAAAD6Y/pwh44arKiuM_NBqB1H7Pz4-7QhUxAgZkACLcBGAs/s1600/spring-boot-logo.png',
    category: 'Backend',
    tags: ['Java', 'Spring Boot', 'Backend'],
  },
  {
    id: 2,
    title: 'National Spatial Data Infrastructure',
    client: 'Badan Informasi Geospasial',
    description: 'Fullstack geospatial data platform developed using Backend Java & Frontend React.js.',
    image:
      'https://keyholesoftware.com/wp-content/uploads/Spring-Boot-React-862x431.png.webp',
    category: 'Fullstack',
    tags: ['Java', 'React.js', 'Fullstack'],
  },
  {
    id: 3,
    title: 'CEISA Project',
    client: 'Direktorat Jenderal Bea & Cukai',
    description: 'Maintained and resolved production bugs on the existing CEISA 4.0 customs platform.',
    image:
      'https://i0.wp.com/customspedia.com/wp-content/uploads/2023/08/Peningkatan-Pelayanan-Terintegrasi-Melalui-CEISA-4.0-oleh-Bea-Cukai.png?ssl=1',
    category: 'Frontend',
    tags: ['React.js', 'Bug Fixing', 'Government'],
  },
  {
    id: 4,
    title: 'TOGI Landing Web',
    client: 'TOG Indonesia',
    description: 'Maintained and enhanced the existing web recruitment platform for TOG Indonesia.',
    image: togi,
    category: 'Fullstack',
    tags: ['React.js', 'Web Recruitment', 'UI'],
  },
  {
    id: 5,
    title: 'Anya Chatbot Apps - AIA',
    client: 'AIA Financial',
    description: 'L2 Application Support handling backend diagnostics, log analysis, and issue resolution.',
    image: 'https://statik.tempo.co/data/2020/10/28/id_976864/976864_720.jpg',
    category: 'L2 Support',
    tags: ['Java', 'L2 Support', 'Backend'],
  },
  {
    id: 6,
    title: 'IPOS BCA Credit Life - AIA',
    client: 'AIA Financial',
    description: 'L2 Application Support responsible for data validation, testing, and system reliability.',
    image: 'https://statik.tempo.co/data/2020/10/28/id_976864/976864_720.jpg',
    category: 'L2 Support',
    tags: ['Data Validation', 'Testing', 'L2 Support'],
  },
  {
    id: 7,
    title: 'Vymo - AIA',
    client: 'AIA Financial',
    description: 'L2 Application Support focused on data validation and operational monitoring.',
    image: 'https://statik.tempo.co/data/2020/10/28/id_976864/976864_720.jpg',
    category: 'L2 Support',
    tags: ['Data Validation', 'Monitoring', 'L2 Support'],
  },
];

const CATEGORIES = ['All', 'Backend', 'Fullstack', 'Frontend', 'L2 Support'];

function Project() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="project" className="hacker-section">
      <Container>
        <div className="section-header">
          <span className="section-tag">03 // PROJECTS_RECON</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <div className="section-divider" />
        </div>

        <div className="project-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              [{cat.toUpperCase()}]
            </button>
          ))}
        </div>

        <Row className="g-4 justify-content-center">
          {filteredProjects.map((project) => (
            <Col key={project.id} lg={4} md={6} sm={12}>
              <article className="hacker-project-card">
                <div className="project-img-wrapper">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span className="project-category-badge">{project.category}</span>
                </div>
                <div className="project-body">
                  <div className="project-client">@ {project.client}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Project;
