import React from 'react';
import './App.css';

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h1 className="logo">Portfolio</h1>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Hi, I'm a Developer</h1>
          <p>Building clean, functional, and user-centric web applications.</p>
          <a href="#contact" className="btn">Get In Touch</a>
        </div>
      </header>

      <section id="features" className="section features-container">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="card">
            <h3>Fast Performance</h3>
            <p>Optimized builds using Vite for near-instant load times and HMR.</p>
          </div>
          <div className="card">
            <h3>Responsive Design</h3>
            <p>Mobile-first approach ensuring a seamless experience across all devices.</p>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a software engineer focused on building robust front-end interfaces 
          and scalable back-end systems. My goal is to bridge the gap between 
          complex logic and intuitive design.
        </p>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Feel free to reach out for collaborations or just a friendly hello.</p>
        <div className="contact-links">
          <a href="mailto:example@email.com">Email</a>
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>

      <footer>
        {/* <p>&copy; {new Date().getFullYear()} DevPortfolio. All rights reserved.</p> */}
      </footer>
    </div>
  );
}

export default App;