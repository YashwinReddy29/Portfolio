export default function AboutSection() {
  return (
    <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', padding:'0 clamp(24px,6vw,80px)' }}>
      <div style={{ maxWidth:900, width:'100%' }}>
        <p style={{ fontSize:10, letterSpacing:'0.3em', color:'#0EF0A4', marginBottom:16 }}>// ABOUT</p>
        <h2 style={{ fontSize:'clamp(28px,5vw,52px)', fontWeight:900, color:'#F0F0FA', letterSpacing:'-0.03em', marginBottom:32 }}>Who I Am</h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:40 }}>

          {/* Left: photo + bio */}
          <div>
            {/* Photo */}
            <div style={{ display:'flex', alignItems:'center', gap:18, marginBottom:24 }}>
              <div style={{ position:'relative', flexShrink:0 }}>
                <div style={{
                  position:'absolute', inset:-2, borderRadius:'50%',
                  background:'conic-gradient(from 0deg, #0EF0A4, #9B59FF, #F5A623, #0EF0A4)',
                  filter:'blur(3px)', opacity:0.4,
                }} />
                <img
                  src="/photo.jpg"
                  alt="Yashwin Reddy"
                  style={{
                    width:72, height:72,
                    borderRadius:'50%',
                    objectFit:'cover',
                    objectPosition:'center top',
                    display:'block',
                    position:'relative',
                    border:'2px solid rgba(6,6,15,0.8)',
                  }}
                />
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:'#F0F0FA' }}>Yashwin Reddy Lakkireddy</div>
                <div style={{ fontSize:10, color:'rgba(14,240,164,0.6)', letterSpacing:'0.1em', marginTop:3 }}>AI ENGINEER</div>
                <div style={{ fontSize:10, color:'rgba(240,240,250,0.3)', marginTop:2 }}>Syracuse, NY</div>
              </div>
            </div>

            <p style={{ fontSize:'clamp(11px,1.1vw,13px)', lineHeight:2, color:'rgba(240,240,250,0.58)', marginBottom:18 }}>
              I grew up in Bangalore, where half my friend group was already building things before anyone called it a career.
              That culture of making stuff, figuring it out, shipping it, breaking it, doing it again, is still how I work.
            </p>
            <p style={{ fontSize:'clamp(11px,1.1vw,13px)', lineHeight:2, color:'rgba(240,240,250,0.58)', marginBottom:18 }}>
              I moved to Syracuse for my MS in Computer Science and spent two years building production systems across AI, backend,
              and mobile. The thing I kept coming back to: most AI demos look impressive until someone actually depends on them.
              I got obsessed with evaluation infrastructure, building the harness before trusting the output.
            </p>
            <p style={{ fontSize:'clamp(11px,1.1vw,13px)', lineHeight:2, color:'rgba(240,240,250,0.55)', marginBottom:24 }}>
              Graduated May 2026. Now looking for the problem worth spending the next few years on.
            </p>

            <div style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'10px 16px', border:'1px solid rgba(245,166,35,0.22)', background:'rgba(245,166,35,0.04)' }}>
              <span style={{ color:'#F5A623', fontSize:12 }}>★</span>
              <span style={{ fontSize:11, color:'rgba(240,240,250,0.65)' }}>2nd Place, RhythmRx, United AI Project Sprint 2026</span>
            </div>
          </div>

          {/* Right: trait cards */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:12, alignContent:'start' }}>
            {[
              ['Eval before shipping', 'I build the RAGAS harness before I trust any output. Metrics first, features second.', '#0EF0A4'],
              ['No handoffs', 'Schema to mobile to Edge Function. I own each layer so nothing gets lost in translation.', '#F5A623'],
              ['Real systems', 'Fraud pipelines, rate limiters, triage agents. Things that had to hold up under load.', '#9B59FF'],
              ['AI safety instinct', 'ChainSight came from noticing what models cannot see about their own outputs. Still pulling on that thread.', '#0EF0A4'],
            ].map(([title, desc, color]) => (
              <div key={title}
                style={{ padding:'18px 16px', border:'1px solid rgba(240,240,250,0.06)', background:'rgba(240,240,250,0.02)', transition:'border-color 0.2s,transform 0.2s' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor=`${color}40`; e.currentTarget.style.transform='translateY(-2px)' }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(240,240,250,0.06)'; e.currentTarget.style.transform='translateY(0)' }}>
                <div style={{ fontSize:11, fontWeight:700, color, marginBottom:8 }}>{title}</div>
                <div style={{ fontSize:10, color:'rgba(240,240,250,0.32)', lineHeight:1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
