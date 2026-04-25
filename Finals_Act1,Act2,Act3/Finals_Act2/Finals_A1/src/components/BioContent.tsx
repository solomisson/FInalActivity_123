import './BioContent.css'

export default function BioContent() {
  return (
    <section className="bio">
      <div className="bio-grid">
        <div className="bio-text">
          <h3>Who Am I?</h3>
          <p>
            I'm a Computer Science student with a deep passion for building
            clean, functional, and user-friendly web applications. I love
            turning ideas into reality through code.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies,
            reading tech blogs, or playing chess.
          </p>
        </div>
        <div className="bio-skills">
          <h3>Skills</h3>
          <ul>
            <li>React & TypeScript</li>
            <li>Node.js & Express</li>
            <li>HTML5 & CSS3</li>
            <li>Git & GitHub</li>
            <li>REST APIs</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
