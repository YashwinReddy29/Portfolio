import { motion } from 'framer-motion'

const socials = [
  {
    label: 'EMAIL',
    handle: 'yashwinlakkireddy@gmail.com',
    sub: 'Fastest response',
    href: 'mailto:yashwinlakkireddy@gmail.com',
    color: '#0EF0A4',
    icon: '✉',
  },
  {
    label: 'LINKEDIN',
    handle: 'yashwinreddy29',
    sub: 'Professional network',
    href: 'https://linkedin.com/in/yashwinreddy29',
    color: '#F5A623',
    icon: 'in',
  },
  {
    label: 'GITHUB',
    handle: 'YashwinReddy29',
    sub: '20+ repositories',
    href: 'https://github.com/YashwinReddy29',
    color: '#9B59FF',
    icon: '{}',
  },
]

export default function ConnectSection() {
  return (
    <section style={{ padding: 'clamp(64px,10vh,120px) clamp(24px,6vw,80px)', maxWidth: 900, margin: '0 auto' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: 48, textAlign: 'center' }}
      >
        <p style={{ fontSize: 10, letterSpacing: '0.3em', color: '#0EF0A4', marginBottom: 12 }}>// FIND ME ONLINE</p>
        <h2 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 900, color: '#F0F0FA', letterSpacing: '-0.03em', marginBottom: 12 }}>
          Let's Build Something
        </h2>
        <p style={{ fontSize: 13, color: 'rgba(240,240,250,0.38)', maxWidth: 420, margin: '0 auto' }}>
          I respond fastest to email. LinkedIn if you want context first. GitHub if you want to see the work before the conversation.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        {socials.map((s, i) => (
          <motion.a
            key={s.label}
            href={s.href}
            target={s.label !== 'EMAIL' ? '_blank' : '_self'}
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            style={{
              display: 'flex', flexDirection: 'column', gap: 14,
              padding: '22px 20px',
              border: `1px solid rgba(240,240,250,0.07)`,
              background: 'rgba(240,240,250,0.015)',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              position: 'relative', overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = `${s.color}45`
              e.currentTarget.style.background = `${s.color}06`
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(240,240,250,0.07)'
              e.currentTarget.style.background = 'rgba(240,240,250,0.015)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            {/* Ambient glow */}
            <div style={{
              position: 'absolute', top: -20, right: -20, width: 80, height: 80,
              borderRadius: '50%', background: `${s.color}0a`,
              filter: 'blur(20px)', pointerEvents: 'none',
            }} />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{
                width: 36, height: 36, borderRadius: 4,
                background: `${s.color}12`, border: `1px solid ${s.color}28`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700, color: s.color,
              }}>
                {s.icon}
              </span>
              <span style={{ fontSize: 10, letterSpacing: '0.2em', color: `${s.color}60` }}>→</span>
            </div>

            <div>
              <div style={{ fontSize: 9, letterSpacing: '0.25em', color: 'rgba(240,240,250,0.28)', marginBottom: 4 }}>
                {s.label}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#F0F0FA', marginBottom: 4 }}>
                {s.handle}
              </div>
              <div style={{ fontSize: 9, color: 'rgba(240,240,250,0.3)' }}>{s.sub}</div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
