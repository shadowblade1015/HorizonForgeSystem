import { useEffect, useRef, useState, type CSSProperties } from 'react'
import HeatSeam from './HeatSeam'
import Reveal from './Reveal'

const MONO = 'var(--hfs-font-mono)'

// RAW scatter: {left, top, rotate} per chip
const MESSY = [
  { l: '3%', t: 26, r: -5 },
  { l: '44%', t: 10, r: 4 },
  { l: '7%', t: 168, r: 3 },
  { l: '41%', t: 226, r: -5 },
  { l: '17%', t: 352, r: -2 },
]

const CHIPS = [
  { m: 'Inbox: 43 unread inquiries', mt: 'OVERDUE', f: '01 · Intake form on the website', ft: 'LIVE' },
  { m: 'leads_v7_FINAL_(2).xlsx', mt: 'DUPLICATE', f: '02 · One CRM record per client', ft: 'CLEAN' },
  { m: 'Sticky note: “call them back??”', mt: 'LOST', f: '03 · Follow-up sends in 24h', ft: 'RUNNING' },
  { m: 'The Friday copy-paste ritual', mt: 'MANUAL', f: '04 · Weekly report sends itself', ft: 'RUNNING' },
  { m: '“Ask Dana how it works”', mt: 'NO OWNER', f: '05 · Documented handoff guide', ft: 'OWNED' },
]

export default function ForgeDemo() {
  // With reduced motion we don't auto-advance — leave the FORGED state showing.
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [forged, setForged] = useState(reducedMotion)
  const pausedRef = useRef(false)

  useEffect(() => {
    if (reducedMotion) return
    const timer = setInterval(() => {
      if (!pausedRef.current) setForged((f) => !f)
    }, 3200)
    return () => clearInterval(timer)
  }, [reducedMotion])

  const chipStyle = (i: number): CSSProperties => ({
    position: 'absolute',
    width: 'min(86%, 330px)',
    boxSizing: 'border-box',
    left: forged ? '50%' : MESSY[i].l,
    top: forged ? 22 + i * 84 : MESSY[i].t,
    transform: forged ? 'translateX(-50%) rotate(0deg)' : `rotate(${MESSY[i].r}deg)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    background: forged ? 'var(--hfs-navy-chip-forged)' : 'var(--hfs-navy-chip-raw)',
    border: `1px solid ${forged ? 'rgba(127,176,204,.4)' : 'rgba(127,176,204,.2)'}`,
    borderRadius: 14,
    padding: '13px 15px',
    boxShadow: forged ? '0 8px 24px rgba(0,0,0,.45)' : '0 12px 30px rgba(0,0,0,.5)',
    fontFamily: forged ? MONO : 'var(--hfs-font-sans)',
    fontSize: forged ? 12.5 : 13.5,
    fontWeight: forged ? 600 : 500,
    color: forged ? 'var(--hfs-on-navy)' : 'var(--hfs-on-navy-soft)',
    transition: `all .8s cubic-bezier(.22,.75,.2,1) ${i * 90}ms`,
    zIndex: 2,
  })

  const tagStyle = (i: number): CSSProperties => ({
    fontFamily: MONO,
    fontSize: 9.5,
    fontWeight: 600,
    letterSpacing: '.06em',
    padding: '3px 8px',
    borderRadius: 6,
    flexShrink: 0,
    background: forged ? 'rgba(52,211,153,.14)' : 'rgba(248,113,113,.14)',
    color: forged ? 'var(--hfs-state-forged)' : 'var(--hfs-state-raw)',
    border: `1px solid ${forged ? 'rgba(52,211,153,.34)' : 'rgba(248,113,113,.32)'}`,
    transition: `all .5s ease ${i * 90}ms`,
  })

  return (
    <section style={{ background: 'var(--hfs-navy-section)' }}>
      <Reveal className="hfs-container" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 600, letterSpacing: '.08em', color: 'var(--hfs-blueprint-light)' }}>
            FIG. 01
          </span>
          <span style={{ flex: 1, borderTop: '1px dashed rgba(127,176,204,.3)' }} />
          <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: '.08em', color: 'var(--hfs-blueprint-dim)' }}>
            THE TRANSFORMATION
          </span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 48,
            alignItems: 'center',
            marginTop: 32,
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(30px, 3.4vw, 40px)',
                lineHeight: 1.08,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--hfs-white)',
              }}
            >
              Watch a mess become a system.
            </h2>
            <p style={{ margin: '16px 0 0', fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,.74)', maxWidth: 480 }}>
              This is the whole job, compressed: five scattered artifacts — sticky notes, duplicate
              spreadsheets, an overflowing inbox — forged into one owned, documented workflow.
            </p>
            <p style={{ margin: '18px 0 0', fontFamily: MONO, fontSize: 11.5, letterSpacing: '.06em', color: 'var(--hfs-blueprint-light)' }}>
              LOOPING → RAW ↔ FORGED, ON REPEAT
            </p>
          </div>
          <div>
            <div
              className="hfs-forge-card"
              onMouseEnter={() => (pausedRef.current = true)}
              onMouseLeave={() => (pausedRef.current = false)}
              style={{
                position: 'relative',
                background: 'var(--hfs-navy-card)',
                border: '1px solid rgba(127,176,204,.28)',
                borderRadius: 22,
                boxShadow: '0 30px 70px rgba(0,0,0,.5)',
                padding: 22,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 600, letterSpacing: '.08em', color: 'var(--hfs-on-navy)' }}>
                  CLIENT INTAKE — BEFORE / AFTER
                </span>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: '.06em',
                    color: forged ? 'var(--hfs-state-forged)' : 'var(--hfs-state-raw)',
                    transition: 'color .4s ease',
                  }}
                >
                  {forged ? 'STATE: FORGED — 5 STEPS, 1 OWNER' : 'STATE: RAW — 5 ARTIFACTS, 0 OWNERS'}
                </span>
              </div>
              <div
                style={{
                  position: 'relative',
                  height: 462,
                  marginTop: 14,
                  border: '1px dashed rgba(127,176,204,.26)',
                  borderRadius: 14,
                  backgroundImage:
                    'linear-gradient(rgba(127,176,204,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(127,176,204,.1) 1px,transparent 1px)',
                  backgroundSize: '28px 28px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: 30,
                    bottom: 30,
                    width: 0,
                    borderLeft: '2px dashed rgba(127,176,204,.55)',
                    transform: 'translateX(-50%)',
                    opacity: forged ? 1 : 0,
                    transition: 'opacity .6s ease .4s',
                  }}
                />
                {CHIPS.map((chip, i) => (
                  <div key={chip.f} style={chipStyle(i)}>
                    <span>{forged ? chip.f : chip.m}</span>
                    <span style={tagStyle(i)}>{forged ? chip.ft : chip.mt}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 16 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: MONO,
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: '.08em',
                    color: 'var(--hfs-blueprint-light)',
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 999,
                      background: 'var(--hfs-blueprint-light)',
                      animation: 'hfsPulse 1.8s ease-in-out infinite',
                      flexShrink: 0,
                    }}
                  />
                  AUTO-CYCLING
                </span>
                <span style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(255,255,255,.6)', textAlign: 'right' }}>
                  Same work. One system.
                  <br />
                  That's the whole trick.
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      <HeatSeam variant="blue" />
    </section>
  )
}
