import { useEffect, useRef } from 'react'

export default function Background() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let mx = window.innerWidth / 2, my = window.innerHeight / 2

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY })

    const orbs = [
      { x: 0.2, y: 0.25, r: 320, c: '14,240,164', a: 0.055, vx: 0.18, vy: 0.09 },
      { x: 0.78, y: 0.65, r: 400, c: '155,89,255', a: 0.04, vx: -0.12, vy: 0.14 },
      { x: 0.5,  y: 0.82, r: 250, c: '245,166,35', a: 0.035, vx: 0.09, vy: -0.11 },
    ]

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      orbs.forEach(o => {
        o.x += o.vx / canvas.width
        o.y += o.vy / canvas.height
        if (o.x < 0 || o.x > 1) o.vx *= -1
        if (o.y < 0 || o.y > 1) o.vy *= -1
        const cx = o.x * canvas.width, cy = o.y * canvas.height
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r)
        g.addColorStop(0, `rgba(${o.c},${o.a})`)
        g.addColorStop(1, `rgba(${o.c},0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(cx, cy, o.r, 0, Math.PI * 2)
        ctx.fill()
      })

      // Mouse proximity glow — small emerald bloom at cursor
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 120)
      mg.addColorStop(0, 'rgba(14,240,164,0.06)')
      mg.addColorStop(1, 'rgba(14,240,164,0)')
      ctx.fillStyle = mg
      ctx.beginPath()
      ctx.arc(mx, my, 120, 0, Math.PI * 2)
      ctx.fill()

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      {/* Canvas orbs */}
      <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.9 }} />
      
      {/* CSS perspective floor grid */}
      <div className="floor-grid" />
      
      {/* Horizon line */}
      <div className="horizon" />
      
      {/* Vignette edges */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 3,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(6,6,15,0.7) 100%)',
        pointerEvents: 'none',
      }} />
    </>
  )
}
