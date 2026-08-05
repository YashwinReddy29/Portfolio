export default function ContactSection() {
  const links = [
    { label:'EMAIL', val:'yashwinlakkireddy@gmail.com', href:'mailto:yashwinlakkireddy@gmail.com', color:'#0EF0A4' },
    { label:'GITHUB', val:'github.com/YashwinReddy29', href:'https://github.com/YashwinReddy29', color:'#F5A623' },
    { label:'LINKEDIN', val:'linkedin.com/in/yashwinreddy29', href:'https://linkedin.com/in/yashwinreddy29', color:'#9B59FF' },
  ]

  return (
    <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', padding:'0 clamp(24px,6vw,80px)' }}>
      <div style={{ maxWidth:700, width:'100%' }}>
        <p style={{ fontSize:10, letterSpacing:'0.3em', color:'#0EF0A4', marginBottom:16 }}>// CONNECT</p>
        <h2 style={{ fontSize:'clamp(28px,5vw,52px)', fontWeight:900, color:'#F0F0FA', letterSpacing:'-0.03em', marginBottom:12 }}>Get In Touch</h2>
        <p style={{ fontSize:13, color:'rgba(240,240,250,0.42)', marginBottom:40, lineHeight:1.7 }}>
          If you are working on something real — not a pitch, not a prototype —
          and you need someone who builds the evaluation layer before trusting the output,
          reach out. I will reply.
        </p>

        <div style={{ display:'flex', flexDirection:'column', gap:10, maxWidth:500 }}>
          {links.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 18px', border:'1px solid rgba(240,240,250,0.07)', background:'rgba(240,240,250,0.015)', textDecoration:'none', transition:'all 0.2s' }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor=`${l.color}40`; e.currentTarget.style.background=`rgba(240,240,250,0.03)`; e.currentTarget.style.transform='translateX(4px)' }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(240,240,250,0.07)'; e.currentTarget.style.background='rgba(240,240,250,0.015)'; e.currentTarget.style.transform='translateX(0)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:16 }}>
                <span style={{ fontSize:9, letterSpacing:'0.25em', color:'rgba(240,240,250,0.25)', width:60 }}>{l.label}</span>
                <span style={{ fontSize:12, color:'rgba(240,240,250,0.55)' }}>{l.val}</span>
              </div>
              <span style={{ fontSize:12, color:l.color, opacity:0.6 }}>→</span>
            </a>
          ))}
        </div>

        <p style={{ marginTop:36, fontSize:9, letterSpacing:'0.2em', color:'rgba(240,240,250,0.18)' }}>
          Syracuse, NY · Open to Remote, NYC, SF, Seattle, Boston
        </p>

        <div style={{ marginTop:24, padding:'12px 16px', border:'1px solid rgba(14,240,164,0.12)', background:'rgba(14,240,164,0.03)', display:'inline-flex', alignItems:'center', gap:8 }}>
          <span className="status-pulse" style={{ display:'inline-block', width:6, height:6, borderRadius:'50%', background:'#0EF0A4' }} />
          <span style={{ fontSize:9, letterSpacing:'0.2em', color:'rgba(14,240,164,0.6)' }}>ACTIVELY SEEKING FULL-TIME ENGINEERING ROLES</span>
        </div>
      </div>
    </div>
  )
}
