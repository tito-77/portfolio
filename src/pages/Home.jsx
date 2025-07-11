import React from 'react';
import './Home.css';

const Home = () => (
  <div className="home-container">
    <section className="hero">
      <h1 className="hero-title">Hi, I'm Titus Kiprotich</h1>
      <p className="hero-subtitle">A passionate full-stack developer based in Kenya.
       

I'm a curious mind with a builder’s heart, someone who sees problems as invitations and lines of code as brushstrokes. Whether I’m crafting digital experiences, solving real-world challenges, or exploring how technology can be more human, I thrive at the intersection of creativity and logic.

From early experiments with simple scripts to full-blown applications, my journey has been one of relentless learning. I believe that great work comes not just from talent, but from intention, empathy, and the willingness to iterate.

Outside the screen, you’ll find me scribbling ideas in notebooks, dissecting how things work, and probably getting lost in a rabbit hole of “just one more article.” I value clarity over noise, purpose over flash, and growth over comfort.

Every project I take on is a canvas — and I’m here to make it count.
      </p>
      <a href="./Projects" className="cta-btn">View My Work</a>
    </section>
  </div>
);

export default Home;