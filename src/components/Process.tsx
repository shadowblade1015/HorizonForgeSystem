import type { CSSProperties } from 'react'
import Reveal from './Reveal'

const STEPS: { n: string; title: string; desc: string; circle: CSSProperties }[] = [
  {
    n: '01',
    title: 'Diagnose',
    desc: 'Map the workflow. Find the leaks.',
    circle: { background: 'var(--hfs-charcoal)', color: 'var(--hfs-white)', border: '2px solid var(--hfs-charcoal)' },
  },
  {
    n: '02',
    title: 'Design',
    desc: 'Sketch the simpler path, on one page.',
    circle: { background: 'var(--hfs-white)', color: 'var(--hfs-ember-deep)', border: '2px solid var(--hfs-ember-deep)' },
  },
  {
    n: '03',
    title: 'Build',
    desc: 'Forge it: clean naming, real test data.',
    circle: { background: 'var(--hfs-white)', color: 'var(--hfs-ember)', border: '2px solid var(--hfs-ember)' },
  },
  {
    n: '04',
    title: 'Train',
    desc: 'Docs and walkthroughs — no guessing.',
    circle: { background: 'var(--hfs-white)', color: 'var(--hfs-ember-forge)', border: '2px solid var(--hfs-ember-forge)' },
  },
  {
    n: '05',
    title: 'Maintain',
    desc: 'Refine as you grow. Never restart.',
    circle: { background: 'var(--hfs-ember-forge)', color: 'var(--hfs-white)', border: '2px solid var(--hfs-ember-forge)' },
  },
]

export default function Process() {
  return (
    <section id="process" style={{ background: 'var(--hfs-white)' }}>
      <Reveal className="hfs-container" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div
          style={{
            fontFamily: 'var(--hfs-font-mono)',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '.08em',
            color: 'var(--hfs-ember)',
          }}
        >
          HOW METAL MOVES
        </div>
        <h2
          style={{
            margin: '14px 0 0',
            fontSize: 'clamp(30px, 3.4vw, 40px)',
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--hfs-charcoal)',
            maxWidth: 560,
          }}
        >
          Five heats. One working system.
        </h2>
        <div style={{ position: 'relative', marginTop: 48 }}>
          <div
            className="hfs-heat-rail"
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 20,
              left: 21,
              right: '12%',
              height: 2,
              background: 'linear-gradient(90deg, #15191D, #9A3412, #B94214, #F97316)',
            }}
          />
          <div
            style={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 170px), 1fr))',
              gap: '28px 20px',
            }}
          >
            {STEPS.map((s) => (
              <div key={s.n}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 999,
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: 'var(--hfs-font-mono)',
                    fontSize: 13,
                    fontWeight: 600,
                    ...s.circle,
                  }}
                >
                  {s.n}
                </div>
                <h3 style={{ margin: '16px 0 0', fontSize: 16.5, fontWeight: 700, color: 'var(--hfs-charcoal)' }}>
                  {s.title}
                </h3>
                <p style={{ margin: '6px 0 0', fontSize: 13.5, lineHeight: 1.6, color: 'var(--color-text-secondary-strong)' }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
