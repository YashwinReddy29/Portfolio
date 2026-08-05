import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const sections = [
  { id: 'hero', label: 'INIT' },
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXP' },
  { id: 'projects', label: 'PROJ' },
  { id: 'skills', label: 'STACK' },
  { id: 'contact', label: 'CONN' },
]

export default function SideNav() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      // Find which section's sticky panel is currently centered in the viewport
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        // Section is considered "active" when its top half is in view
        if (rect.top <= window.innerHeight * 0.6) {
          setActive(sections[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      style={{
        position: 'fixed', right: 24, top: '50%', transform: 'translateY(-50%)',
        zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14,
      }}
    >
      {sections.map((s) => {
        const isActive = active === s.id
        return (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'none', border: 'none', padding: 0,
            }}
          >
            {isActive && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ fontSize: 9, letterSpacing: '0.2em', color: '#0EF0A4' }}
              >
                {s.label}
              </motion.span>
            )}
            <motion.div
              animate={{
                width: isActive ? 20 : 6,
                background: isActive ? '#0EF0A4' : 'rgba(240,240,250,0.2)',
              }}
              style={{
                height: 2, borderRadius: 1,
                boxShadow: isActive ? '0 0 6px rgba(14,240,164,0.7)' : 'none',
              }}
              transition={{ duration: 0.2 }}
            />
          </button>
        )
      })}
    </div>
  )
}
