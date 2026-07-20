import HeatSeam from './HeatSeam'
import Reveal from './Reveal'

const BUILDS = [
  {
    title: 'Revive & Renew Health',
    sub: 'Site · Intake · Front-desk routing',
    img: 'portfolio-revive-renew-health.png',
    alt: 'Revive and Renew Health website',
  },
  {
    title: 'AFarringtale Productions',
    sub: 'Portfolio · Scoped inquiry flow',
    img: 'portfolio-afarringtale-productions.png',
    alt: 'AFarringtale Productions website',
  },
]

export default function Work() {
  return (
    <section id="work" style={{ background: 'var(--hfs-charcoal)' }}>
      <Reveal className="hfs-container" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <div
              style={{
                fontFamily: 'var(--hfs-font-mono)',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '.08em',
                color: 'var(--hfs-ember-forge)',
              }}
            >
              RECENT BUILDS
            </div>
            <h2
              style={{
                margin: '14px 0 0',
                fontSize: 'clamp(30px, 3.4vw, 40px)',
                lineHeight: 1.08,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--hfs-white)',
              }}
            >
              Out of the forge.
            </h2>
          </div>
          <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'rgba(255,255,255,.6)', maxWidth: 360, margin: 0 }}>
            Live client systems — built, tested, documented, handed off.
          </p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: 20,
            marginTop: 40,
          }}
        >
          {BUILDS.map((b) => (
            <div
              key={b.title}
              className="hfs-card-rise-8"
              style={{
                background: 'var(--hfs-graphite)',
                border: '1px solid rgba(255,255,255,.09)',
                borderRadius: 22,
                padding: 16,
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}${b.img}`}
                alt={b.alt}
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '16/10',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,.08)',
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '16px 8px 8px' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--hfs-white)' }}>{b.title}</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'rgba(255,255,255,.6)' }}>{b.sub}</p>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--hfs-font-mono)',
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: '.08em',
                    color: 'var(--hfs-ember-forge)',
                    border: '1px solid rgba(249,115,22,.4)',
                    borderRadius: 8,
                    padding: '4px 9px',
                    flexShrink: 0,
                  }}
                >
                  SHIPPED
                </span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
      <HeatSeam />
    </section>
  )
}
