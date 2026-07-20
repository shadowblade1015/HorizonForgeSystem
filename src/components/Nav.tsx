import { Menu } from 'lucide-react'
import type { GoFn } from '../App'
import Wordmark from './Wordmark'

const LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'who', label: 'Who we help' },
] as const

export default function Nav({ go, onOpenMobile }: { go: GoFn; onOpenMobile: () => void }) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 90,
        background: 'var(--hfs-charcoal)',
        borderBottom: '1px solid rgba(255,255,255,.08)',
      }}
    >
      <div
        className="hfs-container"
        style={{
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', cursor: 'pointer' }} onClick={() => go('top')}>
          <Wordmark withKicker />
        </div>
        <nav className="hfs-nav-links">
          {LINKS.map((l) => (
            <button key={l.id} className="hfs-navlink" onClick={() => go(l.id)}>
              {l.label}
            </button>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            className="hfs-btn-ember hfs-nav-cta"
            style={{ padding: '11px 22px', fontSize: 14 }}
            onClick={() => go('contact')}
          >
            Request an audit
          </button>
          <button className="hfs-burger" aria-label="Open menu" onClick={onOpenMobile}>
            <Menu size={22} strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  )
}
