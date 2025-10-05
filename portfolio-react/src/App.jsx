import './App.css'
import Footer from './component/footer/Footer'
import HeroSection from './component/hero-section/HeroSection'
import InfoSection from './component/info-section/InfoSection'
import Navbar from './component/navabr/Navbar'
import Projects from './component/projects/Projects'

function App() {

  return (
    <>

      <Navbar></Navbar>
      <HeroSection></HeroSection>
      <InfoSection></InfoSection>
      <Projects></Projects>
      <Footer></Footer>

    </>
  )
}

export default App
