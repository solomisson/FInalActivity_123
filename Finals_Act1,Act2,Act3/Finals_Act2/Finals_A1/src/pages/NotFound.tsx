import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="not-found">
        <h1>404</h1>
        <p>Oops! The page you're looking for doesn't exist.</p>
        <Link to="/" className="back-home">Go Back Home</Link>
      </div>
      <Footer />
    </div>
  )
}
