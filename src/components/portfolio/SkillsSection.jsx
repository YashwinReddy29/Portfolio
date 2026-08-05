const layers = [
  { id:'L0', title:'Languages', color:'168,85,247', skills:['Python','Go','Java','TypeScript','JavaScript','SQL'] },
  { id:'L1', title:'AI / ML', color:'14,240,164', skills:['LangGraph','LangChain','LangSmith','RAGAS','MCP','LLaMA 3.1','Groq','RAG','XGBoost','scikit-learn','SHAP','MLflow'] },
  { id:'L2', title:'Frameworks', color:'245,166,35', skills:['FastAPI','Flask','Spring Boot','Next.js','React Native','React','Gin'] },
  { id:'L3', title:'Databases', color:'6,182,212', skills:['PostgreSQL','Redis','MySQL','Supabase','ChromaDB','Qdrant','Neo4j'] },
  { id:'L4', title:'Infrastructure', color:'34,197,94', skills:['Docker','Apache Kafka','GitHub Actions','CI/CD','Prometheus','gRPC'] },
  { id:'L5', title:'Tools', color:'249,115,22', skills:['Stripe Connect','Prisma ORM','JWT','WebSocket','Supabase Edge Functions','Spring Data JPA','Git','Jira'] },
]

export default function SkillsSection() {
  return (
    <div style={{ width:'100%', height:'100%', display:'flex', alignItems:'center', padding:'0 clamp(24px,6vw,80px)' }}>
      <div style={{ maxWidth:900, width:'100%' }}>
        <p style={{ fontSize:10, letterSpacing:'0.3em', color:'#0EF0A4', marginBottom:16 }}>// STACK</p>
        <h2 style={{ fontSize:'clamp(28px,5vw,52px)', fontWeight:900, color:'#F0F0FA', letterSpacing:'-0.03em', marginBottom:28 }}>Tech Stack</h2>

        <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
          {layers.map(layer => (
            <div key={layer.id}>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                <span style={{ fontSize:9, letterSpacing:'0.2em', color:`rgba(${layer.color},0.6)` }}>{layer.id}</span>
                <div style={{ height:1, width:32, background:`linear-gradient(90deg,rgba(${layer.color},0.5),transparent)` }} />
                <span style={{ fontSize:11, fontWeight:500, color:'rgba(240,240,250,0.5)', letterSpacing:'0.1em' }}>{layer.title}</span>
              </div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                {layer.skills.map(skill => (
                  <span key={skill}
                    style={{ fontSize:11, padding:'6px 12px', border:`1px solid rgba(${layer.color},0.2)`, color:`rgba(${layer.color},0.85)`, background:`rgba(${layer.color},0.06)`, transition:'all 0.15s' }}
                    onMouseEnter={e=>{ e.currentTarget.style.borderColor=`rgba(${layer.color},0.5)`; e.currentTarget.style.background=`rgba(${layer.color},0.12)`; e.currentTarget.style.transform='translateY(-1px)' }}
                    onMouseLeave={e=>{ e.currentTarget.style.borderColor=`rgba(${layer.color},0.2)`; e.currentTarget.style.background=`rgba(${layer.color},0.06)`; e.currentTarget.style.transform='translateY(0)' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
