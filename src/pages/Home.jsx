import React, { useState } from 'react';
import { Menu, X, Linkedin, Github, Mail } from 'lucide-react';
import './Home.css';
import img from '../assets/img.jpeg';

const projects = [
  {
    title: 'Beacon – Real-Time Disaster Alerting Application',
    description: 'A machine learning–powered platform that detects and alerts users about ongoing disasters by analyzing real-time social media data.',
    link: '#',
  },
  // {
  //   title: 'Flood Prediction from Tweets',
  //   description: 'A Django-based application that collects tweets, processes them using NLP, and predicts potential flood events.',
  //   link: '#',
  // },
  // {
  //   title: 'Oman Public Eye – Mobile Hazard Reporting App',
  //   description: 'A bilingual citizen reporting app that allows users to report public hazards directly to government agencies.',
  //   link: '#',
  // },
  // {
  //   title: 'Kivy Mobile App – Oman Public Eye Variant',
  //   description: 'A Kivy-based version of the Oman Public Eye app with an Oman flag–themed UI.',
  //   link: '#',
  // },
  // {
  //   title: 'Portfolio Website Boilerplate',
  //   description: 'A full-stack template for a personal portfolio with MongoDB integration.',
  //   link: '#',
  // },
  // {
  //   title: 'To-Do List App (MySQL Backend)',
  //   description: 'A backend service for a task management app with structured MVC architecture.',
  //   link: '#',
  // },
  {
    title: 'Social Media App Starter',
    description: 'A boilerplate for a modern social media app with authentication integration.',
    link: '#',
  },
  {
    title: 'M-Pesa Statement Analyzer',
    description: 'A financial analysis tool that processes uploaded M-Pesa statements to provide spending insights.',
    link: '#',
  },
  {
    title: 'React Task Manager App with AuthContext',
    description: 'A task management web app with real-time authentication state management.',
    link: '#',
  },
  {
    title: 'Blog Application with AI Post Generator',
    description: 'A content creation platform allowing manual or AI-assisted blog post writing.',
    link: '#',
  },
  {
    title: 'Ticket Selling Web App with M-Pesa Integration',
    description: 'A ticketing platform with digital delivery and payment processing.',
    link: '#',
  },
  {
    title: 'Donation Web App with M-Pesa (Daraja API)',
    description: 'A Node.js donation platform with secure payment tracking.',
    link: '#',
  },
  {
    title: 'League Management System',
    description: 'A sports league management platform similar to the English Premier League.',
    link: '#',
  },
  // {
  //   title: 'Invitation-Based Admin Registration System',
  //   description: 'A secure backend feature where only existing admins can invite new admins.',
  //   link: '#',
  // },
  // {
  //   title: 'Hapi.js Admin CRUD Backend',
  //   description: 'A content management backend built with Hapi.js and Sequelize ORM.',
  //   link: '#',
  // },
];

const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink = `mailto:tituskiprotich97@gmail.com?subject=Contact from Portfolio&body=Name: ${name}%0D%0AEmail: ${email}%0D%0AMessage: ${message}`;
    window.location.href = mailtoLink;

    setFormStatus('success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="contact-form-container">
      {formStatus === 'success' ? (
        <p className="form-success-message">Thank you for your message! Your email client should have opened with a draft.</p>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input 
              type="text" 
              id="name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="form-input" 
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="form-input" 
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea 
              id="message" 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              className="form-textarea" 
              rows="4" 
              required 
            />
          </div>
          <button type="submit" className="form-submit-button">
            Send Message
          </button>
        </form>
      )}
    </div>
  );
};

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="app-container">
      {/* Header and Navigation */}
      <header className="header">
        <nav className="nav">
          <div className="logo">
            {'Titus Kemboi'}
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="menu-button-container">
            <button onClick={toggleMenu} className="menu-button">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>
        {isMenuOpen && (
          <div className="mobile-menu">
            <a href="#about" onClick={toggleMenu}>About</a>
            <a href="#projects" onClick={toggleMenu}>Projects</a>
            <a href="#contact" onClick={toggleMenu}>Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <h1 className="hero-title">
          Hello, I'm <span className="hero-title-name">Titus Kemboi</span>
        </h1>
        <p className="hero-subtitle">
          A passionate software developer specializing in creating beautiful and functional web applications.
        </p>
        <a href="#contact" className="hero-button">
          Get in Touch
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-container about-container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <img 
              src={img} 
              alt="Your Photo" 
              className="about-photo"
            />
            <p className="about-text">
              I’m a curious mind with a builder’s heart — someone who can turn an idea scribbled on a napkin into a fully functional app that solves real-world problems.
From disaster detection systems that scan social media in real time, to ticketing platforms that deliver seats straight to your inbox, to mobile apps that empower citizens to make their communities safer — I’ve had the privilege of bringing diverse projects to life.

I speak many languages — not just English and Swahili, but also Python, JavaScript, SQL, and the ever-fickle dialect of API documentation. I thrive at the intersection of creativity and technology, where design meets logic and innovation meets practicality.

What excites me most is building things that matter — products that save time, connect people, solve challenges, or even save lives. I’m always looking for new problems to solve, new tools to learn, and new ways to make the digital world a little smarter, friendlier, and more impactful.

When I’m not coding, you’ll probably find me exploring new tech trends, sketching out my next project idea, or perfecting the art of making a good cup of coffee — because every great line of code deserves one.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="section-container">
          <h2 className="section-title">My Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <a href={project.link} className="project-link">View Project &rarr;</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container contact-container">
          <h2 className="contact-title">Contact Me</h2>
          <p className="contact-text">
            I'm currently open to new opportunities. Feel free to reach out!
          </p>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Titus Kemboi. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
