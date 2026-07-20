import { useCallback } from 'react'
import type { GoFn } from '../App'
import HeatSeam from './HeatSeam'
import Reveal from './Reveal'

export default function Hero({ go }: { go: GoFn }) {
  // React doesn't always reflect the muted attribute, which breaks autoplay
  // policies — set it imperatively before attempting play().
  const videoRef = useCallback((el: HTMLVideoElement | null) => {
    if (!el) return
    el.muted = true
    el.loop = true
    el.playsInline = true
    const p = el.play()
    if (p) p.catch(() => {}) // autoplay rejected: sit on the poster frame
  }, [])

  const gridMask = 'radial-gradient(ellipse 70% 75% at 22% 30%, black 12%, transparent 68%)'

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--hfs-hero-night)',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '72%', zIndex: 0 }}>
        <video
          ref={videoRef}
          src={`${import.meta.env.BASE_URL}horizon-forge-hero-v2.mp4`}
          autoPlay
          muted
          loop
          playsInline
          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(90deg,#070A0B 0%,rgba(7,10,11,.95) 30%,rgba(7,10,11,.5) 62%,rgba(7,10,11,.14) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(180deg,rgba(7,10,11,.5) 0%,rgba(7,10,11,0) 16%,rgba(7,10,11,0) 90%,rgba(7,10,11,.8) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />
      <div
        className="hfs-container"
        style={{ position: 'relative', zIndex: 2, width: '100%', paddingTop: 110, paddingBottom: 110 }}
      >
        <Reveal style={{ maxWidth: 560 }}>
          <div
            style={{
              fontFamily: 'var(--hfs-font-mono)',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '.12em',
              color: 'var(--hfs-ember-forge)',
            }}
          >
            HORIZON FORGE SYSTEMS — SYSTEMS STUDIO
          </div>
          <h1
            style={{
              margin: '20px 0 0',
              fontSize: 'clamp(46px, 6vw, 76px)',
              lineHeight: 0.98,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: 'var(--hfs-white)',
            }}
          >
            Raw process in.
            <br />
            Working system out.
          </h1>
          <p
            style={{
              margin: '24px 0 0',
              fontSize: 18,
              lineHeight: 1.7,
              color: 'rgba(255,255,255,.82)',
              maxWidth: 500,
            }}
          >
            We take the workflow you're running on sticky notes and spreadsheets — and forge it into a
            website, CRM, and automation stack your team actually uses.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 34 }}>
            <button
              className="hfs-btn-ember"
              style={{ padding: '16px 30px', fontSize: 15 }}
              onClick={() => go('contact')}
            >
              Request a free systems audit
            </button>
            <button
              className="hfs-btn-ghost-dark"
              style={{ padding: '16px 30px', fontSize: 15 }}
              onClick={() => go('work')}
            >
              See what leaves the forge →
            </button>
          </div>
        </Reveal>
      </div>
      <HeatSeam style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2 }} />
    </section>
  )
}
