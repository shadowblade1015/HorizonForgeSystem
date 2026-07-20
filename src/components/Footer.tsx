import Wordmark from './Wordmark'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--hfs-ink)', borderTop: '1px solid var(--hfs-graphite)' }}>
      <div
        className="hfs-container"
        style={{
          paddingTop: 48,
          paddingBottom: 96,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <Wordmark size={18} />
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,.5)' }}>
            Built systems. Cleaner operations. Less friction.
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
          <a
            href="mailto:hello@horizonforgesystems.com"
            style={{ fontSize: 13.5, color: 'rgba(255,255,255,.85)', textDecoration: 'none' }}
          >
            hello@horizonforgesystems.com
          </a>
          <span
            style={{
              fontFamily: 'var(--hfs-font-mono)',
              fontSize: 10,
              letterSpacing: '.08em',
              color: 'rgba(255,255,255,.4)',
            }}
          >
            GUID.ME + DATA FOUNDRY — SOON
          </span>
        </div>
      </div>
    </footer>
  )
}
