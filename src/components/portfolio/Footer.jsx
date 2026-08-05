import { useState, useEffect } from 'react'
export default function Footer() {
  const [t, setT] = useState(new Date())
  useEffect(() => { const i = setInterval(() => setT(new Date()), 1000); return () => clearInterval(i) }, [])
  return (
    <div style={{ height:52, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 clamp(24px,6vw,80px)', borderTop:'1px solid rgba(240,240,250,0.04)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <span className="status-pulse" style={{ display:'inline-block', width:6, height:6, borderRadius:'50%', background:'#0EF0A4' }} />
        <span style={{ fontSize:9, letterSpacing:'0.2em', color:'rgba(240,240,250,0.18)' }}>SYSTEM_STATUS: ONLINE</span>
      </div>
      <span style={{ fontSize:9, letterSpacing:'0.15em', color:'rgba(240,240,250,0.14)' }}>
        {t.toLocaleTimeString('en-US', { hour12: false })} · YASHWIN REDDY LAKKIREDDY
      </span>
    </div>
  )
}
