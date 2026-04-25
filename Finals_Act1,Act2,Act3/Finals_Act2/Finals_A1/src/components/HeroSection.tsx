import { Link } from 'react-router-dom'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Hi, I'm <span className="highlight">Juan dela Cruz</span></h2>
        <p>A passionate web developer crafting modern digital experiences.</p>
        <div className="hero-buttons">
          <Link to="/about" className="btn btn-primary">About Me</Link>
          <Link to="/contact" className="btn btn-outline">Contact Me</Link>
        </div>
      </div>
    </section>
  )
}
