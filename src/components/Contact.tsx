import { useRef, useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import HeatSeam from './HeatSeam'

const LABEL: React.CSSProperties = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--hfs-charcoal)',
  marginBottom: 6,
}

const ERROR_LINE: React.CSSProperties = {
  minHeight: 16,
  fontSize: 12.5,
  color: 'var(--hfs-error)',
  marginTop: 4,
}

export default function Contact() {
  const [done, setDone] = useState(false)
  const [errs, setErrs] = useState<{ name?: string; email?: string }>({})
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const name = (nameRef.current?.value ?? '').trim()
    const email = (emailRef.current?.value ?? '').trim()
    const next: typeof errs = {}
    if (!name) next.name = 'Tell us who to reply to.'
    if (!email) next.email = 'We need an email to reply.'
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'That email doesn’t look right.'
    if (Object.keys(next).length) {
      setErrs(next)
      return
    }
    setErrs({})
    setDone(true)
  }

  const clearErr = (field: 'name' | 'email') => {
    setErrs((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  return (
    <section id="contact" style={{ position: 'relative', background: 'var(--hfs-charcoal)' }}>
      <HeatSeam />
      <div
        className="hfs-container"
        style={{
          paddingTop: 96,
          paddingBottom: 96,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 56,
          alignItems: 'center',
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(36px, 4.4vw, 56px)',
              lineHeight: 1.0,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--hfs-white)',
            }}
          >
            Bring us one messy workflow.
          </h2>
          <p style={{ margin: '20px 0 0', fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,.72)', maxWidth: 500 }}>
            We'll heat it, hammer it, and hand it back as a system — mapped, priced fixed, and
            documented. The audit is free and the map is yours either way.
          </p>
          <div
            style={{
              marginTop: 28,
              fontFamily: 'var(--hfs-font-mono)',
              fontSize: 12,
              lineHeight: 2.1,
              letterSpacing: '.05em',
              color: 'rgba(255,255,255,.55)',
            }}
          >
            <div>&gt; 30-MIN WORKING CALL</div>
            <div>&gt; ONE-PAGE WORKFLOW MAP</div>
            <div>&gt; FIXED-SCOPE QUOTE, UP FRONT</div>
          </div>
        </div>
        <div
          style={{
            background: 'var(--hfs-white)',
            borderRadius: 22,
            padding: 30,
            boxShadow: '0 30px 80px rgba(0,0,0,.45)',
          }}
        >
          {!done ? (
            <form onSubmit={submit} noValidate>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--hfs-charcoal)' }}>
                Request a free systems audit
              </h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
                  gap: 14,
                  marginTop: 20,
                }}
              >
                <div>
                  <label htmlFor="fb-name" style={LABEL}>
                    Name *
                  </label>
                  <input
                    id="fb-name"
                    name="name"
                    type="text"
                    placeholder="Jordan Avery"
                    ref={nameRef}
                    onInput={() => clearErr('name')}
                    className={`hfs-field${errs.name ? ' hfs-field--error' : ''}`}
                  />
                  <div style={ERROR_LINE}>{errs.name ?? ''}</div>
                </div>
                <div>
                  <label htmlFor="fb-email" style={LABEL}>
                    Email *
                  </label>
                  <input
                    id="fb-email"
                    name="email"
                    type="email"
                    placeholder="you@organization.org"
                    ref={emailRef}
                    onInput={() => clearErr('email')}
                    className={`hfs-field${errs.email ? ' hfs-field--error' : ''}`}
                  />
                  <div style={ERROR_LINE}>{errs.email ?? ''}</div>
                </div>
              </div>
              <div style={{ marginTop: 2 }}>
                <label htmlFor="fb-friction" style={LABEL}>
                  Where's the friction?
                </label>
                <select id="fb-friction" name="friction" defaultValue="" className="hfs-field" style={{ cursor: 'pointer' }}>
                  <option value="">Choose one (optional)</option>
                  <option value="website">Our website</option>
                  <option value="intake">Lead intake &amp; follow-up</option>
                  <option value="crm">CRM / client records</option>
                  <option value="admin">Manual admin work</option>
                  <option value="reporting">Reporting</option>
                  <option value="unsure">Not sure yet</option>
                </select>
              </div>
              <div style={{ marginTop: 16 }}>
                <label htmlFor="fb-msg" style={LABEL}>
                  Anything else?
                </label>
                <textarea
                  id="fb-msg"
                  name="msg"
                  rows={3}
                  placeholder="Tell us about the workflow that hurts the most…"
                  className="hfs-field"
                  style={{ lineHeight: 1.55, resize: 'vertical' }}
                />
              </div>
              <button
                type="submit"
                className="hfs-btn-ember"
                style={{ width: '100%', marginTop: 18, padding: '16px 28px', fontSize: 15 }}
              >
                Put it in the forge
              </button>
              <p style={{ margin: '14px 0 0', textAlign: 'center', fontSize: 12.5, color: 'var(--color-text-secondary-strong)' }}>
                Replies within one business day. No retainer pitch.
              </p>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '26px 8px' }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 999,
                  background: 'var(--hfs-success-bg)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto',
                  color: 'var(--hfs-success)',
                }}
              >
                <Check size={24} strokeWidth={2.4} />
              </div>
              <h3 style={{ margin: '18px 0 0', fontSize: 21, fontWeight: 700, color: 'var(--hfs-charcoal)' }}>
                In the queue.
              </h3>
              <p style={{ margin: '10px auto 0', fontSize: 14.5, lineHeight: 1.65, color: 'var(--color-text-secondary-strong)', maxWidth: 340 }}>
                We'll reply within one business day with time slots. You'll leave the call with a
                one-page map of your workflow.
              </p>
              <div
                style={{
                  fontFamily: 'var(--hfs-font-mono)',
                  fontSize: 11,
                  letterSpacing: '.08em',
                  color: 'var(--hfs-ember)',
                  marginTop: 14,
                }}
              >
                STATUS: AWAITING FIRST HEAT
              </div>
              <button
                className="hfs-btn-secondary"
                style={{ marginTop: 18, padding: '11px 22px', fontSize: 14 }}
                onClick={() => {
                  setDone(false)
                  setErrs({})
                }}
              >
                Send another request
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
