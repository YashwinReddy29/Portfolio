import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [vis, setVis] = useState(false)
  const [click, setClick] = useState(false)
  const [hover, setHover] = useState(false)
  const mx = useMotionValue(-100), my = useMotionValue(-100)
  const rx = useSpring(mx, { damping: 30, stiffness: 300, mass: 0.5 })
  const ry = useSpring(my, { damping: 30, stiffness: 300, mass: 0.5 })
  useEffect(() => {
    const m = (e) => { mx.set(e.clientX); my.set(e.clientY); setVis(true) }
    const d = () => setClick(true), u = () => setClick(false)
    const o = (e) => setHover(!!e.target.closest('a,button,[data-cursor]'))
    window.addEventListener('mousemove', m)
    window.addEventListener('mousedown', d)
    window.addEventListener('mouseup', u)
    window.addEventListener('mouseover', o)
    return () => { window.removeEventListener('mousemove', m); window.removeEventListener('mousedown', d); window.removeEventListener('mouseup', u); window.removeEventListener('mouseover', o) }
  }, [])
  if (!vis) return null
  return (
    <>
      <motion.div style={{ position:'fixed', pointerEvents:'none', zIndex:9999, x:mx, y:my, translateX:'-50%', translateY:'-50%', width:click?5:3.5, height:click?5:3.5, borderRadius:'50%', background:hover?'#F5A623':'#0EF0A4', transition:'width 0.1s,height 0.1s,background 0.15s' }} />
      <motion.div style={{ position:'fixed', pointerEvents:'none', zIndex:9998, x:rx, y:ry, translateX:'-50%', translateY:'-50%', width:hover?42:26, height:hover?42:26, borderRadius:'50%', border:`1px solid ${hover?'rgba(245,166,35,0.65)':'rgba(14,240,164,0.5)'}`, scale:click?0.7:1, transition:'width 0.18s,height 0.18s,border-color 0.15s' }} />
    </>
  )
}
