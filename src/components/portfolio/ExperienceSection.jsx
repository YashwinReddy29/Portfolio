const exp = [
  {
    role: 'Software Engineer, Mobile and Full Stack',
    co: 'iConsult Collaborative',
    loc: 'Syracuse, NY',
    period: 'Jan 2026 — Present',
    color: '#0EF0A4',
    note: 'The real thing about this role is owning it end to end. No handoffs.',
    pts: [
      'Building a production music lesson marketplace: React Native and Expo for iOS and Android, Next.js web, admin dashboard, Supabase backend, and Stripe Connect payments — all in a TypeScript monorepo, shipping to production weekly via GitHub Actions CI/CD.',
      'The AI work I am most proud of here: a LangGraph recommendation agent with RAGAS-gated evaluation and LangSmith tracing. The eval harness was built before the feature shipped. Eval gated CI/CD blocks releases automatically when quality drops.',
      'Built an MCP server exposing enterprise data tools with three tier role based access control and full per session audit logging. Sub 50ms tool call round trips in production.',
    ],
    stack: ['React Native', 'Next.js', 'TypeScript', 'Python', 'LangGraph', 'MCP', 'Supabase', 'Stripe Connect'],
  },
  {
    role: 'Backend Engineer',
    co: 'DVR Softek India Pvt. Ltd',
    loc: 'Bengaluru, India',
    period: 'Dec 2022 — May 2024',
    color: '#F5A623',
    note: 'Where I learned that production databases are not patient with bad queries.',
    pts: [
      'Worked on a property management platform for a real estate client across 18 months of continuous production ownership. Booking, payment collection, and reporting APIs built in Java 11 and Spring Boot.',
      'Redesigned SQL queries and added covering indexes on buyer and payment tables after profiling showed the slow paths under load. Resolved production defects in Jira tracked sprints. The kind of work that is invisible when it goes well.',
    ],
    stack: ['Java 11', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'JUnit', 'Maven', 'Git', 'Jira'],
  },
]

export default function ExperienceSection() {
  return (
    <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', padding:'0 clamp(24px,6vw,80px)' }}>
      <div style={{ maxWidth:900, width:'100%' }}>
        <p style={{ fontSize:10, letterSpacing:'0.3em', color:'#0EF0A4', marginBottom:16 }}>// EXPERIENCE</p>
        <h2 style={{ fontSize:'clamp(28px,5vw,52px)', fontWeight:900, color:'#F0F0FA', letterSpacing:'-0.03em', marginBottom:32 }}>Work History</h2>

        <div style={{ position:'relative' }}>
          <div style={{ position:'absolute', left:0, top:0, bottom:0, width:1, background:'rgba(240,240,250,0.05)' }} />
          <div style={{ display:'flex', flexDirection:'column', gap:28 }}>
            {exp.map(job => (
              <div key={job.co} style={{ paddingLeft:24, position:'relative' }}>
                <div style={{ position:'absolute', left:-4, top:6, width:9, height:9, borderRadius:'50%', background:job.color, boxShadow:`0 0 10px ${job.color}88` }} />
                <div style={{ padding:'20px', border:'1px solid rgba(240,240,250,0.06)', background:'rgba(240,240,250,0.015)', transition:'border-color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=`${job.color}30`}
                  onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(240,240,250,0.06)'}>
                  
                  <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8, marginBottom:8 }}>
                    <div>
                      <div style={{ fontSize:13, fontWeight:700, color:'#F0F0FA' }}>{job.role}</div>
                      <div style={{ fontSize:11, color:job.color, marginTop:3 }}>{job.co}</div>
                    </div>
                    <div style={{ textAlign:'right' }}>
                      <div style={{ fontSize:10, color:'rgba(240,240,250,0.3)', letterSpacing:'0.1em' }}>{job.period}</div>
                      <div style={{ fontSize:9, color:'rgba(240,240,250,0.2)', marginTop:2 }}>{job.loc}</div>
                    </div>
                  </div>

                  {/* Personal note — Aditya's style: an honest one-liner about the role */}
                  <p style={{ fontSize:11, fontStyle:'italic', color:`${job.color}70`, marginBottom:14, paddingBottom:12, borderBottom:'1px solid rgba(240,240,250,0.04)' }}>
                    {job.note}
                  </p>

                  <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {job.pts.map((pt, pi) => (
                      <div key={pi} style={{ display:'flex', gap:8 }}>
                        <span style={{ color:job.color, fontSize:9, marginTop:3, flexShrink:0 }}>▸</span>
                        <p style={{ fontSize:11, lineHeight:1.75, color:'rgba(240,240,250,0.48)', margin:0 }}>{pt}</p>
                      </div>
                    ))}
                  </div>

                  <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginTop:14, paddingTop:12, borderTop:'1px solid rgba(240,240,250,0.04)' }}>
                    {job.stack.map(t => (
                      <span key={t} style={{ fontSize:9, padding:'3px 8px', border:`1px solid ${job.color}28`, color:`${job.color}aa`, background:`${job.color}06`, letterSpacing:'0.1em' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
