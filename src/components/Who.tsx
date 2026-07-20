import Reveal from './Reveal'

const AUDIENCES = [
  {
    kicker: 'PRIMARY',
    kickerColor: 'var(--hfs-ember)',
    title: 'Small businesses',
    body: 'Service businesses, clinics, local operators, and creative brands. Lead capture, booking, follow-up, review requests, and a dashboard the owner actually reads.',
  },
  {
    kicker: 'ALSO SERVED',
    kickerColor: 'var(--color-text-secondary-strong)',
    title: 'Nonprofits & ministries',
    body: 'Donor forms, volunteer onboarding, event registration, program intake, and board reporting — treated as serious operations, not small-time.',
  },
]

export default function Who() {
  return (
    <section id="who" style={{ background: 'var(--hfs-ash)' }}>
      <Reveal className="hfs-container" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <h2
          style={{
            margin: 0,
            fontSize: 'clamp(30px, 3.4vw, 40px)',
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--hfs-charcoal)',
            maxWidth: 620,
          }}
        >
          Built for operators the big agencies overlook.
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: 20,
            marginTop: 44,
          }}
        >
          {AUDIENCES.map((a) => (
            <div
              key={a.kicker}
              style={{
                background: 'var(--hfs-white)',
                border: '1px solid var(--hfs-mist)',
                borderRadius: 22,
                padding: 32,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--hfs-font-mono)',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '.1em',
                  color: a.kickerColor,
                }}
              >
                {a.kicker}
              </div>
              <h3 style={{ margin: '12px 0 0', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--hfs-charcoal)' }}>
                {a.title}
              </h3>
              <p style={{ margin: '10px 0 0', fontSize: 15, lineHeight: 1.65, color: 'var(--color-text-secondary-strong)' }}>
                {a.body}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
