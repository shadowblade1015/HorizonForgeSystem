import { X } from 'lucide-react'
import type { GoFn } from '../App'
import Wordmark from './Wordmark'

const LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'who', label: 'Who we help' },
  { id: 'contact', label: 'Contact' },
] as const

export default function MobileMenu({ go, onClose }: { go: GoFn; onClose: () => void }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 250,
        background: 'var(--hfs-charcoal)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 24px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Wordmark size={18} />
        <button
          aria-label="Close menu"
          onClick={onClose}
          style={{
            width: 44,
            height: 44,
            display: 'grid',
            placeItems: 'center',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,.2)',
            borderRadius: 999,
            color: 'var(--hfs-white)',
            cursor: 'pointer',
          }}
        >
          <X size={20} strokeWidth={2} />
        </button>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 48 }}>
        {LINKS.map((l) => (
          <button
            key={l.id}
            onClick={() => go(l.id)}
            style={{
              background: 'none',
              border: 'none',
              textAlign: 'left',
              padding: '12px 0',
              color: 'var(--hfs-white)',
              fontFamily: 'var(--hfs-font-sans)',
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              cursor: 'pointer',
            }}
          >
            {l.label}
          </button>
        ))}
      </nav>
      <button
        className="hfs-btn-ember"
        style={{ marginTop: 'auto', padding: '16px 28px', fontSize: 15 }}
        onClick={() => go('contact')}
      >
        Request a free systems audit
      </button>
    </div>
  )
}
