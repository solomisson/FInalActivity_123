import { Link } from 'react-router-dom'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-tag">
          <span className="hero-tag-dot" />
          Available for Opportunities
        </div>
        <h1>
          Full-Stack
          <br />
          Developer &amp;
          <span className="name"> Lim Kim Carlo</span>
        </h1>
        <p className="hero-desc">
          A Computer Science student passionate about crafting clean,
          performant, and user-centered digital experiences from front to back.
        </p>
        <div className="hero-actions">
          <Link to="/about" className="btn btn-primary">View My Work</Link>
          <Link to="/contact" className="btn btn-ghost">Get In Touch</Link>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card">
          <div className="hero-card-label">At a Glance</div>
          <div className="hero-stats-grid">
            <div className="stat-box">
              <div className="stat-num">3<span>+</span></div>
              <div className="stat-lbl">Years Coding</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">20<span>+</span></div>
              <div className="stat-lbl">Projects</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">10<span>+</span></div>
              <div className="stat-lbl">Technologies</div>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-label">Tech Stack</div>
          <div className="hero-stack">
            {['React', 'TypeScript', 'Node.js', 'Express', 'HTML5', 'CSS3', 'Git', 'REST APIs'].map(t => (
              <span className="stack-pill" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
