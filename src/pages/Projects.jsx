import React from 'react';
import './Projects.css';

const Projects = () => (
  <section className="projects-container">
    <h2 className="projects-title">Projects</h2>
    <div className="projects-list">
      <div className="project-card">
        <h3 className="project-title">Task Tracker</h3>
        <p className="project-description">
          A React app that helps users manage their daily tasks efficiently.
        </p>
        <div className="project-tags">
          <span className="project-tag">React</span>
          <span className="project-tag">Productivity</span>
        </div>
        <div className="project-links">
          {/* Example: <a href="https://github.com/your-repo" className="project-link" target="_blank" rel="noopener noreferrer">GitHub</a> */}
        </div>
      </div>
      <div className="project-card">
        <h3 className="project-title">Disaster Alert System</h3>
        <p className="project-description">
          An ML-powered tool that detects disasters from social media data in real-time.
        </p>
        <div className="project-tags">
          <span className="project-tag">Machine Learning</span>
          <span className="project-tag">Real-time</span>
        </div>
        <div className="project-links">
          {/* Example: <a href="https://github.com/your-repo" className="project-link" target="_blank" rel="noopener noreferrer">GitHub</a> */}
        
        
        </div>
      </div>
    </div>
  </section>
);

export default Projects;