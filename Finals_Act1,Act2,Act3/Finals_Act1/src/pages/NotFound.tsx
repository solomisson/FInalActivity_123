import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="not-found">
        <div className="not-found-code">404</div>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
      <Footer />
    </div>
  )
}
