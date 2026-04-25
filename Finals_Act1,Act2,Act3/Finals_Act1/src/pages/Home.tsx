import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'
import './Home.css'

export default function Home() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <HeroSection />
      <Footer />
    </div>
  )
}
