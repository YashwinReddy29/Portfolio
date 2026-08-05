import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px',
        background: scrolled ? 'rgba(6,6,15,0.88)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(14,240,164,0.07)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <button onClick={() => go('hero')} style={{ fontSize: 11, fontWeight: 900, letterSpacing: '0.2em', color: '#0EF0A4', background: 'none', border: 'none' }}>
        YR<span style={{ color: 'rgba(14,240,164,0.35)' }}>.</span>DEV
        <span className="blink" style={{ display:'inline-block', width:6, height:13, marginLeft:2, background:'#0EF0A4', verticalAlign:'middle' }} />
      </button>

      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {[['about','ABOUT'],['experience','EXP'],['projects','WORK'],['skills','STACK'],['contact','CONTACT']].map(([id, label]) => (
          <button key={id} onClick={() => go(id)}
            style={{ fontSize: 10, letterSpacing: '0.2em', color: 'rgba(240,240,250,0.35)', background: 'none', border: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = '#0EF0A4'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(240,240,250,0.35)'}
          >
            {label}
          </button>
        ))}
        <a href="mailto:yashwinlakkireddy@gmail.com"
          style={{ fontSize: 10, letterSpacing: '0.2em', padding: '6px 14px', color: '#0EF0A4', border: '1px solid rgba(14,240,164,0.3)', transition: 'background 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,240,164,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          HIRE
        </a>
      </div>
    </motion.nav>
  )
}
