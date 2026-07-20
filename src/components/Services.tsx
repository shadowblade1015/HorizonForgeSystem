import { Check, PanelTop, Workflow } from 'lucide-react'
import type { ReactNode } from 'react'
import Reveal from './Reveal'

const CARDS: {
  icon: ReactNode
  tagLabel: string
  tagDuration: string
  title: string
  desc: string
  items: string[]
}[] = [
  {
    icon: <PanelTop size={24} strokeWidth={1.8} />,
    tagLabel: 'LAUNCH',
    tagDuration: '· 2–3 WKS',
    title: 'Websites & intake',
    desc: 'Clear, fast sites that turn visitors into booked, qualified leads.',
    items: [
      'Marketing site & landing pages',
      'Booking & intake forms',
      'CRM routing + lead capture',
      'Copy, SEO basics & analytics',
    ],
  },
  {
    icon: <Workflow size={24} strokeWidth={1.8} />,
    tagLabel: 'STABILIZE + AUTOMATE',
    tagDuration: '· 1–3 WKS',
    title: 'Workflows & automation',
    desc: 'The system that runs follow-up, records, and reporting on its own.',
    items: [
      'Workflow mapping & cleanup',
      'One clean CRM record per client',
      'Automatic follow-up & reminders',
      'Dashboards & weekly reports',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" style={{ background: 'var(--hfs-white)' }}>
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
          WHAT WE BUILD
        </div>
        <h2
          style={{
            margin: '14px 0 0',
            fontSize: 'clamp(30px, 3.4vw, 40px)',
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--hfs-charcoal)',
            maxWidth: 680,
          }}
        >
          Websites that convert — and the workflows behind them.
        </h2>
        <p style={{ margin: '16px 0 0', fontSize: 17, lineHeight: 1.7, color: 'var(--color-text-secondary-strong)', maxWidth: 600 }}>
          Two core builds, in plain terms: the site that brings people in, and the system that follows
          up, keeps records straight, and reports back — so nobody has to remember to.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: 20,
            marginTop: 44,
          }}
        >
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="hfs-card-rise-6"
              style={{
                background: 'var(--hfs-white)',
                border: '1px solid var(--hfs-mist)',
                borderRadius: 18,
                padding: 30,
                boxShadow: '0 18px 50px rgba(21,25,29,.05)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    background: 'var(--hfs-ash)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--hfs-charcoal)',
                  }}
                >
                  {card.icon}
                </div>
                <span
                  style={{
                    fontFamily: 'var(--hfs-font-mono)',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '.05em',
                    color: 'var(--hfs-ember)',
                  }}
                >
                  {card.tagLabel} <span style={{ color: 'var(--color-text-secondary-strong)' }}>{card.tagDuration}</span>
                </span>
              </div>
              <h3 style={{ margin: '20px 0 0', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--hfs-charcoal)' }}>
                {card.title}
              </h3>
              <p style={{ margin: '8px 0 0', fontSize: 15, lineHeight: 1.65, color: 'var(--color-text-secondary-strong)' }}>
                {card.desc}
              </p>
              <div style={{ height: 1, background: 'var(--hfs-mist)', margin: '22px 0' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                {card.items.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <span style={{ flexShrink: 0, marginTop: 1, color: 'var(--hfs-ember)' }}>
                      <Check size={18} strokeWidth={2.5} />
                    </span>
                    <span style={{ fontSize: 14.5, lineHeight: 1.5, color: 'var(--hfs-charcoal)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 20,
            background: 'var(--hfs-ash)',
            border: '1px solid var(--hfs-mist)',
            borderRadius: 14,
            padding: '20px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px 16px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--hfs-font-mono)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '.08em',
              color: 'var(--hfs-ember)',
              flexShrink: 0,
            }}
          >
            SCALE · PER QUARTER
          </span>
          <span style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--color-text-secondary-strong)' }}>
            <span style={{ color: 'var(--hfs-charcoal)', fontWeight: 600 }}>Grow into it:</span> client
            portals, internal tools, and team training & advisory.
          </span>
        </div>
      </Reveal>
    </section>
  )
}
