import Navbar from '../components/Navbar'
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import Footer from '../components/Footer'
import './Home.css'

export default function Home() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <Header title="Welcome to My Portfolio" subtitle="Building the web, one component at a time." />
      <HeroSection />
      <Footer />
    </div>
  )
}
