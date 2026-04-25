import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-dot">LK</div>
          Lim Kim Carlo
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Lim Kim Carlo. All rights reserved.
        </p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}
