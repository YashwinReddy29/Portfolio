import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const lines = [
  'BANGALORE TO SYRACUSE...',
  'LOADING PRODUCTION SYSTEMS...',
  'CALIBRATING DEPTH ENGINE...',
  'READY.',
]

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [lineIdx, setLineIdx] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const step = () => {
      setProgress(p => {
        const next = Math.min(p + Math.floor(Math.random() * 6) + 2, 100)
        if (next >= 100) {
          setTimeout(() => setExiting(true), 400)
        }
        return next
      })
    }
    const t = setInterval(step, 55)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      setLineIdx(i => Math.min(i + 1, lines.length - 1))
    }, 600)
    return () => clearInterval(t)
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!exiting && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#06060f',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: '32px',
          }}
        >
          {/* Logo mark */}
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={{
              fontSize: 11, letterSpacing: '0.3em', color: 'rgba(14,240,164,0.5)',
              marginBottom: 16
            }}>
              YR.DEV
            </div>
            <div style={{
              fontSize: 32, fontWeight: 900, letterSpacing: '-0.03em',
              color: '#F0F0FA', lineHeight: 1,
            }}>
              YASHWIN<span style={{ color: '#0EF0A4' }}>.</span>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{
              width: '100%', height: 1,
              background: 'rgba(240,240,250,0.08)',
              position: 'relative', overflow: 'hidden',
            }}>
              <motion.div
                style={{ position: 'absolute', left: 0, top: 0, bottom: 0, background: '#0EF0A4' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
              {/* Scan shimmer */}
              <motion.div
                style={{
                  position: 'absolute', top: 0, bottom: 0, width: 60,
                  background: 'linear-gradient(90deg, transparent, rgba(14,240,164,0.5), transparent)',
                }}
                animate={{ left: ['-60px', '340px'] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 10, letterSpacing: '0.15em', color: 'rgba(240,240,250,0.35)' }}>
                {lines[lineIdx]}
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#0EF0A4' }}>
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </div>

          {/* Ambient dots */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: [180, 280, 140][i], height: [180, 280, 140][i],
                borderRadius: '50%',
                background: ['rgba(14,240,164,0.03)', 'rgba(155,89,255,0.025)', 'rgba(245,166,35,0.02)'][i],
                left: [`${[10, 65, 30][i]}%`], top: [`${[15, 60, 70][i]}%`],
                filter: 'blur(60px)',
                pointerEvents: 'none',
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
