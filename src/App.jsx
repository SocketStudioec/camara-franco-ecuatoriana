import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Network from './components/Network.jsx'
import Services from './components/Services.jsx'
import Events from './components/Events.jsx'
import Membership from './components/Membership.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Marquee />
        <About />
        <Network />
        <Services />
        <Events />
        <Membership />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
