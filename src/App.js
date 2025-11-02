import React, { useState } from 'react'
import Background3D from './components/Background3D/Background3D'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Experience from './components/Experience/Experience'
import Footer from  './components/Footer/Footer.jsx'
import Header from './components/Header/Header'
import Navbar from './components/Navbar/Navbar'
// import Skills from './components/Skills/Skills'
import Services from './components/Services/Services'
// import Background from 'three/src/renderers/common/Background.js'
// import Testimonals from './components/Testimonals/Testimonals'

const App = () => {
  const [animationTrigger, setAnimationTrigger] = useState(0);

  const handleNavClick = () => {
    setAnimationTrigger(prev => prev + 1);
  };

  return (
    <>
      {/* Background video: replace the URL with your own hosted .mp4 or CDN link. */}
      <Background3D  videoUrl={'/videos/bg.mp4'} animationTrigger={animationTrigger} />
    <Header/>
    <Navbar onNavClick={handleNavClick} />
    <About/>
    <Experience/>
    <Services/>
    {/* <Skills/>
    <Testimonals/> */}
    <Contact/>
    <Footer/>
    </>
  )
}

export default App