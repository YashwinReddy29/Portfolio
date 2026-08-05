const projects = [
  {
    name: 'Legal RAG Assistant',
    tag: 'AI · RAG',
    color: '#0EF0A4',
    tagline: 'Built the eval harness before trusting a single answer.',
    desc: 'Hybrid BM25-dense retrieval with cross-encoder reranking and Neo4j knowledge graph augmentation. LangGraph orchestrates a multi-step pipeline. Eval-gated CI/CD blocks deploys on quality regression. The design principle: in a domain where wrong answers have consequences, you build the measurement layer first.',
    stack: ['FastAPI', 'LangGraph', 'LangSmith', 'RAGAS', 'ChromaDB', 'Qdrant', 'Neo4j', 'JWT'],
    github: 'https://github.com/YashwinReddy29/Legal-RAG-Assistant',
    status: 'DEPLOYED',
  },
  {
    name: 'Distributed Rate Limiter',
    tag: 'Systems · Go',
    color: '#F5A623',
    tagline: 'What happens when you actually need sub-millisecond latency.',
    desc: 'Multi-tenant rate limiting microservice in Go with Redis sliding window counters and a gRPC interface. Lock-free counter design eliminates race conditions under peak load. The interesting part was proving the design held under adversarial concurrent traffic, not just happy path benchmarks.',
    stack: ['Go', 'Redis', 'gRPC', 'Prometheus', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/YashwinReddy29/rate-limiter',
    status: 'DEPLOYED',
  },
  {
    name: 'Fraud Detection Pipeline',
    tag: 'ML · Kafka',
    color: '#9B59FF',
    tagline: 'Precision at a low false positive rate, not just accuracy.',
    desc: 'Stacked Isolation Forest and XGBoost ensemble on labeled financial transactions. Kafka consumer scoring in real time with exactly-once semantics and dead-letter queue replay. The metric that mattered was precision at a low false positive rate — wrong on legit transactions is expensive. SHAP attribution per decision so analysts can actually verify the reasoning.',
    stack: ['Python', 'XGBoost', 'Kafka', 'FastAPI', 'PostgreSQL', 'MLflow', 'SHAP'],
    github: 'https://github.com/YashwinReddy29/fraud-detection',
    status: 'DEPLOYED',
  },
  {
    name: 'AI Incident Triage Agent',
    tag: 'Agents · MCP',
    color: '#0EF0A4',
    tagline: 'Zero manual dispatch on high confidence decisions.',
    desc: 'LangGraph pipeline classifying ServiceNow incidents by priority, assigning teams, matching BM25 runbooks, and pushing results via REST API without a human in the loop on the obvious ones. The MCP operator override interface was the important design decision — the agent needed a way to be corrected gracefully, not just overridden.',
    stack: ['FastAPI', 'LangGraph', 'BM25', 'MCP', 'React', 'ServiceNow'],
    github: 'https://github.com/YashwinReddy29/incident-triage-agent',
    status: 'DEPLOYED',
  },
  {
    name: 'Real-Time Collaborative Board',
    tag: 'WebSocket · Go',
    color: '#F5A623',
    tagline: 'Fifty people moving cards at the same time without conflict.',
    desc: 'Go/Gin backend with Redis pub/sub fan-out and React 18 drag-and-drop frontend. The technical challenge was conflict-free concurrent state — multiple users moving the same card simultaneously and both seeing the right result. Health check gated CI/CD and Docker Compose so the whole thing runs locally in three minutes.',
    stack: ['Go', 'Gin', 'WebSocket', 'React 18', 'TypeScript', 'Redis', 'PostgreSQL'],
    github: 'https://github.com/YashwinReddy29/Real-Time-Collaborative-Task-Manager',
    status: 'DEPLOYED',
  },
  {
    name: 'ChainSight',
    tag: 'AI Safety · SBOM',
    color: '#9B59FF',
    tagline: 'Models cannot audit the blind spots in their own outputs.',
    desc: 'The insight behind this: when an LLM generates code, it has no visibility into CVEs that postdate its training cutoff. It writes confidently. The code looks clean. But the vulnerability is there. ChainSight intercepts IBM Bob IDE sessions, classifies AI provenance per component, and flags what the model could not have known. IBM Bob Dev Day 2026.',
    stack: ['Python', 'LangChain', 'FastAPI', 'PostgreSQL', 'CycloneDX 1.6', 'IBM Granite'],
    github: 'https://github.com/YashwinReddy29/chainsight',
    status: 'SHIPPED',
  },
]

export default function ProjectsSection() {
  return (
    <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 clamp(24px,6vw,80px)' }}>
      <p style={{ fontSize:10, letterSpacing:'0.3em', color:'#0EF0A4', marginBottom:12 }}>// PROJECTS</p>
      <h2 style={{ fontSize:'clamp(24px,4vw,44px)', fontWeight:900, color:'#F0F0FA', letterSpacing:'-0.03em', marginBottom:24 }}>Selected Work</h2>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))', gap:12, overflowX:'auto', WebkitOverflowScrolling:'touch' }}>
        {projects.map(p => (
          <a key={p.name} href={p.github} target="_blank" rel="noopener noreferrer"
            style={{ display:'block', padding:'16px', border:'1px solid rgba(240,240,250,0.07)', background:'rgba(240,240,250,0.015)', textDecoration:'none', transition:'border-color 0.2s,transform 0.2s', position:'relative', overflow:'hidden' }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor=`${p.color}40`; e.currentTarget.style.transform='translateY(-3px)' }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(240,240,250,0.07)'; e.currentTarget.style.transform='translateY(0)' }}>

            <div style={{ fontSize:8, letterSpacing:'0.2em', color:p.color, background:`${p.color}10`, border:`1px solid ${p.color}30`, padding:'2px 8px', display:'inline-block', marginBottom:8 }}>{p.tag}</div>
            <div style={{ fontSize:12, fontWeight:700, color:'#F0F0FA', marginBottom:4, lineHeight:1.3 }}>{p.name}</div>
            <div style={{ fontSize:10, color:p.color, marginBottom:10, opacity:0.7 }}>{p.tagline}</div>
            <p style={{ fontSize:10, lineHeight:1.65, color:'rgba(240,240,250,0.42)', marginBottom:12 }}>{p.desc}</p>

            <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
              {p.stack.slice(0,4).map(t => (
                <span key={t} style={{ fontSize:8, padding:'2px 6px', border:'1px solid rgba(240,240,250,0.08)', color:'rgba(240,240,250,0.3)', letterSpacing:'0.08em' }}>{t}</span>
              ))}
              {p.stack.length > 4 && <span style={{ fontSize:8, color:'rgba(240,240,250,0.2)', padding:'2px 4px' }}>+{p.stack.length - 4}</span>}
            </div>

            <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:10, paddingTop:8, borderTop:'1px solid rgba(240,240,250,0.04)' }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:p.color, boxShadow:`0 0 5px ${p.color}`, display:'inline-block' }} />
              <span style={{ fontSize:8, letterSpacing:'0.2em', color:`${p.color}80` }}>{p.status}</span>
            </div>
          </a>
        ))}
      </div>

      <div style={{ marginTop:20, textAlign:'center' }}>
        <a href="https://github.com/YashwinReddy29" target="_blank" rel="noopener noreferrer"
          style={{ fontSize:10, letterSpacing:'0.2em', color:'rgba(240,240,250,0.25)', textDecoration:'none', transition:'color 0.15s' }}
          onMouseEnter={e=>e.currentTarget.style.color='#0EF0A4'}
          onMouseLeave={e=>e.currentTarget.style.color='rgba(240,240,250,0.25)'}>
          VIEW ALL ON GITHUB →
        </a>
      </div>
    </div>
  )
}
