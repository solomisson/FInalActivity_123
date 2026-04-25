import Navbar from '../components/Navbar'
import Header from '../components/Header'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'
import './Home.css'

export default function Contact() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <Header title="Contact Me" subtitle="Let's build something great together." />
      <ContactForm />
      <Footer />
    </div>
  )
}
