import Navbar from '../components/Navbar'
import Header from '../components/Header'
import BioContent from '../components/BioContent'
import Footer from '../components/Footer'
import '../pages/Home.css'

export default function About() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <Header title="About Me" subtitle="Get to know the person behind the code." />
      <BioContent />
      <Footer />
    </div>
  )
}
