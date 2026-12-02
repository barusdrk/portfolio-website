import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <Sparkles size={16} />
            Junior Full-Stack Developer
          </div>

          <p className="hero-intro">Hi, I'm Derek.</p>

          <h1>
            I build
            <span> useful web applications.</span>
          </h1>

          <p className="hero-description">
            Full-stack developer focused on React, TypeScript, Node.js,
            Express, and MongoDB. I build responsive web products,
            backend APIs, and AI-powered workflows from frontend to
            deployment.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore My Work
              <ArrowDown size={18} />
            </a>

            <a
              href="mailto:barusdrk@gmail.com"
              className="button button-secondary"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          <div className="hero-social-links">
            <a href="https://github.com/barusdrk" target="_blank" rel="noreferrer">
              <Github size={17} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/derek-barus-5896b3233/" target="_blank" rel="noreferrer">
              <Linkedin size={17} />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <span className="card-label">CORE TECHNOLOGIES</span>
            <h2>Full-Stack Development</h2>
            <div className="hero-stack">
              <span>React</span>
              <span>TypeScript</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
              <span>REST APIs</span>
              <span>AI Integration</span>
            </div>
            <p>Frontend · Backend · Databases · AI · Deployment</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
