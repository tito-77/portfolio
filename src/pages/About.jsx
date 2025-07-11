import React from 'react';
import './About.css';

const About = () => (
  <section className="about-container">
    <h2 className="about-title">About Me</h2>
    <p className="about-description">
      I am a developer with a passion for creating beautiful, responsive web applications. I specialize in JavaScript, React, and Node.js.
    </p>
    <div className="about-skills">
      <span className="skill-badge">JavaScript</span>
      <span className="skill-badge">React</span>
      <span className="skill-badge">Node.js</span>
      <span className="skill-badge">CSS</span>
      <span className="skill-badge">HTML</span>
    </div>
    <div className="about-contact">
      <span>Contact me: </span>
      <a href="mailto:tituskiprotich97@gmail.com">tituskiprotich97@gmail.com</a>
    </div>
  </section>
);

export default About;