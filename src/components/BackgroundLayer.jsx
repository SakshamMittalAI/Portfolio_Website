/**
 * BackgroundLayer — fixed atmospheric layer behind all content.
 *
 * Renders three things:
 * 1. An inline SVG feTurbulence noise texture at very low opacity
 *    (organic grain that replaces the generic dot grid).
 * 2. Three large, blurred, asymmetrically-placed neon-green radial
 *    blobs that slowly drift on independent animation curves.
 *
 * The film-grain pseudo-element lives in index.css (body::after)
 * so it sits above everything but with pointer-events:none.
 */

export default function BackgroundLayer() {
  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ zIndex: -1, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      {/* ── SVG noise texture ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.045 }}
      >
        <filter id="bg-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#bg-noise)" />
      </svg>

      {/* ── Drifting radial blobs ── */}
      {/* Blob 1 — top-left, large */}
      <div
        style={{
          position: 'absolute',
          top: '-8%',
          left: '-6%',
          width: '55vw',
          height: '55vw',
          maxWidth: '700px',
          maxHeight: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(57,255,20,0.09) 0%, transparent 65%)',
          filter: 'blur(80px)',
          animation: 'blob-drift-1 25s ease-in-out infinite',
        }}
      />

      {/* Blob 2 — bottom-right, medium */}
      <div
        style={{
          position: 'absolute',
          bottom: '-12%',
          right: '-4%',
          width: '45vw',
          height: '45vw',
          maxWidth: '600px',
          maxHeight: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(57,255,20,0.07) 0%, transparent 60%)',
          filter: 'blur(90px)',
          animation: 'blob-drift-2 30s ease-in-out infinite',
        }}
      />

      {/* Blob 3 — mid-right, small accent */}
      <div
        style={{
          position: 'absolute',
          top: '38%',
          right: '8%',
          width: '30vw',
          height: '30vw',
          maxWidth: '420px',
          maxHeight: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(57,255,20,0.06) 0%, transparent 55%)',
          filter: 'blur(70px)',
          animation: 'blob-drift-3 22s ease-in-out infinite',
        }}
      />
    </div>
  )
}
