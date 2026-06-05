import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Services from './components/Services'
import Experiences from './components/Experiences'
import FleetTriage from './components/FleetTriage'
import Auction from './components/Auction'
import BrandShowcase from './components/BrandShowcase'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Experiences />
        <FleetTriage />
        <Auction />
        <BrandShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
