import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const roles = ['AI Engineer', 'Backend Systems', 'RAG Pipelines', 'LLM Evaluation', 'Distributed Systems']

function Typewriter({ texts }) {
  const [i, setI] = useState(0), [shown, setShown] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    const cur = texts[i]
    let t
    if (!del && shown.length < cur.length) t = setTimeout(() => setShown(cur.slice(0, shown.length + 1)), 72)
    else if (!del) t = setTimeout(() => setDel(true), 1600)
    else if (del && shown.length > 0) t = setTimeout(() => setShown(shown.slice(0, -1)), 36)
    else { setDel(false); setI((i + 1) % texts.length) }
    return () => clearTimeout(t)
  }, [shown, del, i, texts])
  return (
    <span>
      <span style={{ color: '#F5A623' }}>{shown}</span>
      <span className="blink" style={{ display: 'inline-block', width: 2, height: '1em', marginLeft: 2, background: '#F5A623', verticalAlign: 'text-bottom' }} />
    </span>
  )
}

export default function HeroSection() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 clamp(24px,6vw,80px)', paddingTop: 64 }}>

      {/* Status bar */}
      <motion.div
        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}
      >
        <span className="status-pulse" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#0EF0A4' }} />
        <span style={{ fontSize: 10, letterSpacing: '0.3em', color: 'rgba(14,240,164,0.65)' }}>SYSTEM_ONLINE</span>
        <span style={{ fontSize: 10, color: 'rgba(240,240,250,0.18)', letterSpacing: '0.1em' }}>// AI & BACKEND ENGINEER</span>
      </motion.div>

      {/* Name */}
      <div style={{ overflow: 'hidden', marginBottom: 4 }}>
        <motion.div initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.25, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>
          <h1 style={{ fontSize: 'clamp(48px,9vw,110px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.9, margin: 0, color: '#F0F0FA' }}>YASHWIN</h1>
        </motion.div>
      </div>
      <div style={{ overflow: 'hidden', marginBottom: 28 }}>
        <motion.div initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.4, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>
          <h1 style={{ fontSize: 'clamp(48px,9vw,110px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.9, margin: 0, background: 'linear-gradient(135deg,#0EF0A4,rgba(14,240,164,0.45))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>REDDY</h1>
        </motion.div>
      </div>

      {/* Typewriter */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
        style={{ fontSize: 'clamp(14px,2vw,20px)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}
      >
        <span style={{ color: 'rgba(14,240,164,0.4)', fontSize: 13 }}>&gt;</span>
        <Typewriter texts={roles} />
      </motion.div>

      {/* Bio */}
      <motion.p
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
        style={{ fontSize: 'clamp(11px,1.2vw,13px)', color: 'rgba(240,240,250,0.42)', maxWidth: 520, lineHeight: 1.8, marginBottom: 36 }}
      >
        Bangalore to Syracuse. I build AI systems that ship: RAG pipelines,
        LangGraph agents, distributed backends. MS CS done. Now looking for the
        problem worth spending the next few years on.
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 48 }}
      >
        <button
          onClick={() => go('projects')}
          style={{ fontSize: 10, letterSpacing: '0.2em', padding: '10px 20px', background: 'rgba(14,240,164,0.1)', border: '1px solid rgba(14,240,164,0.35)', color: '#0EF0A4', transition: 'all 0.15s' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,240,164,0.18)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(14,240,164,0.1)' }}
        >
          VIEW_WORK
        </button>

        <button
          onClick={() => go('contact')}
          style={{ fontSize: 10, letterSpacing: '0.2em', padding: '10px 20px', background: 'transparent', border: '1px solid rgba(240,240,250,0.12)', color: 'rgba(240,240,250,0.5)', transition: 'all 0.15s' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(240,240,250,0.04)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
        >
          GET_IN_TOUCH
        </button>

        <a
          href="https://github.com/YashwinReddy29"
          target="_blank" rel="noopener noreferrer"
          style={{ fontSize: 10, letterSpacing: '0.2em', padding: '10px 20px', border: '1px solid rgba(240,240,250,0.12)', color: 'rgba(240,240,250,0.5)', transition: 'all 0.15s', textDecoration: 'none' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(240,240,250,0.3)'; e.currentTarget.style.color = 'rgba(240,240,250,0.85)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(240,240,250,0.12)'; e.currentTarget.style.color = 'rgba(240,240,250,0.5)' }}
        >
          GITHUB →
        </a>

        <a
          href="/resume.pdf"
          download="Yashwin_Reddy_Resume.pdf"
          style={{ fontSize: 10, letterSpacing: '0.2em', padding: '10px 20px', border: '1px solid rgba(240,240,250,0.12)', color: 'rgba(240,240,250,0.5)', transition: 'all 0.15s', textDecoration: 'none' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(240,240,250,0.3)'; e.currentTarget.style.color = 'rgba(240,240,250,0.85)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(240,240,250,0.12)'; e.currentTarget.style.color = 'rgba(240,240,250,0.5)' }}
        >
          RESUME ↓
        </a>
      </motion.div>

      {/* Tags */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 24, borderTop: '1px solid rgba(240,240,250,0.05)' }}
      >
        {[
          ['Production RAG Pipelines', '#0EF0A4'],
          ['LangGraph Agent Systems', '#9B59FF'],
          ['Distributed Backend', '#F5A623'],
          ['LLM Evaluation Infrastructure', '#0EF0A4'],
          ['AI Safety Tooling', '#9B59FF'],
        ].map(([label, color]) => (
          <span key={label} style={{ fontSize: 10, padding: '5px 12px', border: `1px solid ${color}25`, color: `${color}80`, background: `${color}06`, letterSpacing: '0.08em' }}>
            {label}
          </span>
        ))}
      </motion.div>

    </div>
  )
}
