import React from 'react';
import './Contact.css';

const Contact = () => (
  <section className="contact-container">
    <h2 className="contact-title">Contact Me</h2>
    <p className="contact-description">
      Feel free to reach out for collaborations, project inquiries, or just to say hello!
    </p>
    <form className="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea rows="4" placeholder="Your Message" required />
      <button type="submit">Send Message</button>
    </form>
    <div style={{ marginTop: '1.5rem', fontSize: '1.05rem' }}>
      <span>Email: </span>
      <a href="mailto:tituskiprotich97@gmail.com">tituskiprotich97@gmail.com</a>
      <br />
      <span>GitHub: </span>
      <a href="https://github.com/tito-77" target="_blank" rel="noopener noreferrer">github.com/tito-77</a>
    </div>
  </section>
);

export default Contact;