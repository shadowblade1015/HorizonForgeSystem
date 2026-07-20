export default function Wordmark({ size = 19, withKicker = false }: { size?: number; withKicker?: boolean }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 10 }}>
      <span style={{ fontWeight: 800, fontSize: size, letterSpacing: '-0.02em', color: 'var(--hfs-white)' }}>
        Horizon Forge<span style={{ color: 'var(--hfs-ember-forge)' }}>.</span>
      </span>
      {withKicker && (
        <span
          style={{
            fontFamily: 'var(--hfs-font-mono)',
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '.14em',
            color: 'rgba(255,255,255,.5)',
          }}
        >
          SYSTEMS
        </span>
      )}
    </span>
  )
}
