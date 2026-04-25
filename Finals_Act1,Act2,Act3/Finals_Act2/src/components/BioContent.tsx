import './BioContent.css'

const skills = [
  { name: 'React & TypeScript', pct: 90 },
  { name: 'Node.js & Express', pct: 80 },
  { name: 'HTML5 & CSS3', pct: 95 },
  { name: 'Git & GitHub', pct: 85 },
  { name: 'REST APIs', pct: 78 },
]

export default function BioContent() {
  return (
    <section className="bio">
      <div className="bio-grid">
        <div className="bio-intro">
          <p className="section-label">About Me</p>
          <h3>Turning Ideas into Elegant Digital Solutions</h3>
          <p>
            I'm Lim Kim Carlo, a Computer Science student with a deep passion
            for building clean, functional, and user-friendly web applications.
            I love turning complex problems into simple, beautiful interfaces.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies,
            reading tech blogs, or sharpening my skills in competitive programming.
          </p>
          <div className="bio-tags">
            <span className="bio-tag">🎓 CS Student</span>
            <span className="bio-tag">💻 Full-Stack Dev</span>
            <span className="bio-tag">🚀 Open Source</span>
            <span className="bio-tag">♟️ Chess Player</span>
          </div>
        </div>

        <div className="bio-skills-card">
          <p className="section-label">Expertise</p>
          <h3>Technical Skills</h3>
          {skills.map((s) => (
            <div className="skill-item" key={s.name}>
              <div className="skill-header">
                <span>{s.name}</span>
                <span className="skill-pct">{s.pct}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
