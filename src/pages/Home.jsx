import { useState } from 'react'
import LoadingScreen from '../components/portfolio/LoadingScreen'
import Background from '../components/portfolio/Background'
import CustomCursor from '../components/portfolio/CustomCursor'
import ScrollProgress from '../components/portfolio/ScrollProgress'
import Navbar from '../components/portfolio/Navbar'
import SideNav from '../components/portfolio/SideNav'
import ZSection from '../components/portfolio/ZSection'
import HeroSection from '../components/portfolio/HeroSection'
import AboutSection from '../components/portfolio/AboutSection'
import ExperienceSection from '../components/portfolio/ExperienceSection'
import ProjectsSection from '../components/portfolio/ProjectsSection'
import SkillsSection from '../components/portfolio/SkillsSection'
import ContactSection from '../components/portfolio/ContactSection'
import ConnectSection from '../components/portfolio/ConnectSection'
import Footer from '../components/portfolio/Footer'

export default function Home() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />

      <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.4s ease', pointerEvents: loaded ? 'auto' : 'none' }}>
        <CustomCursor />
        <ScrollProgress />
        <Background />
        <Navbar />
        <SideNav />

        <main style={{ position: 'relative', zIndex: 10 }}>

          {/* Hero — starting point, no Z wrap */}
          <div id="hero" style={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center' }}>
            <HeroSection />
          </div>

          {/* Z-scroll sections */}
          <ZSection id="about">
            <div style={{ width:'100%', height:'100%', background:'rgba(6,6,15,0.82)', borderTop:'1px solid rgba(240,240,250,0.05)', borderBottom:'1px solid rgba(240,240,250,0.05)' }}>
              <AboutSection />
            </div>
          </ZSection>

          <ZSection id="experience">
            <div style={{ width:'100%', height:'100%', background:'rgba(6,6,15,0.84)', borderTop:'1px solid rgba(240,240,250,0.05)', borderBottom:'1px solid rgba(240,240,250,0.05)' }}>
              <ExperienceSection />
            </div>
          </ZSection>

          <ZSection id="projects">
            <div style={{ width:'100%', height:'100%', background:'rgba(6,6,15,0.86)', borderTop:'1px solid rgba(240,240,250,0.05)', borderBottom:'1px solid rgba(240,240,250,0.05)' }}>
              <ProjectsSection />
            </div>
          </ZSection>

          <ZSection id="skills">
            <div style={{ width:'100%', height:'100%', background:'rgba(6,6,15,0.84)', borderTop:'1px solid rgba(240,240,250,0.05)', borderBottom:'1px solid rgba(240,240,250,0.05)' }}>
              <SkillsSection />
            </div>
          </ZSection>

          <ZSection id="contact">
            <div style={{ width:'100%', height:'100%', background:'rgba(6,6,15,0.82)', borderTop:'1px solid rgba(240,240,250,0.05)', borderBottom:'1px solid rgba(240,240,250,0.05)' }}>
              <ContactSection />
            </div>
          </ZSection>
        </main>

        {/* ConnectSection — outside Z-scroll, sits as a natural footer section */}
        <div style={{ position: 'relative', zIndex: 10, borderTop: '1px solid rgba(240,240,250,0.05)' }}>
          <ConnectSection />
        </div>

        <div style={{ position: 'relative', zIndex: 10 }}>
          <Footer />
        </div>
      </div>
    </>
  )
}
