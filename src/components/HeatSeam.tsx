import type { CSSProperties } from 'react'

/** 3px horizontal gradient divider — ember by default, blue for FIG. 01. */
export default function HeatSeam({
  variant = 'heat',
  style,
}: {
  variant?: 'heat' | 'blue'
  style?: CSSProperties
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        height: 3,
        background: variant === 'blue' ? 'var(--hfs-seam-blue)' : 'var(--hfs-seam-heat)',
        ...style,
      }}
    />
  )
}
