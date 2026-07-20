const STATS = [
  { value: '48h', color: 'var(--hfs-charcoal)', label: <>audit turnaround,<br />calendar to workflow map</> },
  { value: 'Fixed', color: 'var(--hfs-ember)', label: <>scope and price up front —<br />no retainer ambush</> },
  { value: '100%', color: 'var(--hfs-charcoal)', label: <>of builds ship with docs<br />and a trained team</> },
]

export default function StatsStrip() {
  return (
    <section style={{ background: 'var(--hfs-white)', borderBottom: '1px solid var(--hfs-mist)' }}>
      <div
        className="hfs-container"
        style={{
          paddingTop: 40,
          paddingBottom: 40,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: 28,
        }}
      >
        {STATS.map((s) => (
          <div key={s.value} style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
            <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.03em', color: s.color }}>
              {s.value}
            </span>
            <span style={{ fontSize: 14, lineHeight: 1.45, color: 'var(--color-text-secondary-strong)' }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
