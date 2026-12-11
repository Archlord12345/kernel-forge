import React from 'react'
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

const SPARKS = [
  { x: 140, phase: 0, speed: 3.1, size: 8, color: '#FF7A00' },
  { x: 290, phase: 40, speed: 2.6, size: 6, color: '#FBBF24' },
  { x: 460, phase: 80, speed: 3.4, size: 10, color: '#FF7A00' },
  { x: 640, phase: 20, speed: 2.8, size: 7, color: '#4ADE80' },
  { x: 820, phase: 60, speed: 3.3, size: 9, color: '#FF7A00' },
  { x: 990, phase: 10, speed: 2.5, size: 7, color: '#FBBF24' },
  { x: 1130, phase: 50, speed: 3.0, size: 8, color: '#4ADE80' },
]

export const LogoRevealScene: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Beat 1: Anticipation / Spark (0.0s -> 1.0s)
  const bgGlow = interpolate(frame, [0, 30, 90], [0.15, 0.45, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const gearDraw = interpolate(frame, [0, 42], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  })
  const gearRotate = frame * 0.9

  // Beat 2: Emblem Construction / Spring Slam (0.7s -> 2.8s)
  const logoSpring = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.9 },
  })
  const logoScale = interpolate(logoSpring, [0, 1], [0.22, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const logoRotate = interpolate(logoSpring, [0, 1], [-14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const logoOpacity = interpolate(frame, [18, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Shockwave rings on impact
  const ring1Scale = interpolate(frame, [26, 78], [0.4, 2.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  })
  const ring1Opacity = interpolate(frame, [26, 78], [0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const ring2Scale = interpolate(frame, [36, 92], [0.45, 2.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  })
  const ring2Opacity = interpolate(frame, [36, 92], [0.75, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Beat 3: Wordmark masked slide + Specular light sweep (2.2s -> 6.5s)
  const titleY = interpolate(frame, [52, 82], [115, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  })
  const subtitleOpacity = interpolate(frame, [74, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const sweepX = interpolate(frame, [66, 118], [-140, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  })

  // Beat 4: Subtle breathing hold + smooth exit fade (10.5s -> 12.0s)
  const breathe = 1 + Math.sin(frame * 0.06) * 0.014
  const exitOpacity = interpolate(frame, [330, 360], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const tagWords = ['CODE.', 'FORGE.', 'IMPACT.']
  const tagColors = [
    { bg: '#FBF4E8', fg: '#17120F' },
    { bg: '#FF7A00', fg: '#17120F' },
    { bg: '#4ADE80', fg: '#17120F' },
  ]

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#120E0C',
        opacity: exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Radial Forge Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 48%, rgba(255,122,0,${bgGlow}) 0%, rgba(18,14,12,0.96) 66%)`,
        }}
      />

      {/* Deterministic Rotating Background Gears (SVG Stroke Draw) */}
      <svg viewBox="0 0 1280 720" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <g transform={`rotate(${gearRotate} 190 150)`} opacity={0.22}>
          <circle
            cx={190}
            cy={150}
            r={110}
            stroke="#FF7A00"
            strokeWidth={16}
            strokeDasharray={692}
            strokeDashoffset={692 * gearDraw}
            fill="none"
          />
          <circle cx={190} cy={150} r={54} stroke="#FF7A00" strokeWidth={8} fill="none" />
        </g>
        <g transform={`rotate(${-gearRotate * 0.8} 1090 560)`} opacity={0.2}>
          <circle
            cx={1090}
            cy={560}
            r={136}
            stroke="#4ADE80"
            strokeWidth={18}
            strokeDasharray={855}
            strokeDashoffset={855 * gearDraw}
            fill="none"
          />
          <circle cx={1090} cy={560} r={66} stroke="#4ADE80" strokeWidth={8} fill="none" />
        </g>
        {/* Rising Forge Embers */}
        {SPARKS.map((s, idx) => {
          const y = 740 - (((frame * s.speed + s.phase * 4) % 780))
          const op = interpolate(y, [40, 180, 620, 740], [0, 0.9, 0.9, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
          return <circle key={idx} cx={s.x} cy={y} r={s.size} fill={s.color} opacity={op} />
        })}
      </svg>

      {/* Center Lockup */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${breathe})`,
        }}
      >
        {/* Shockwave Rings */}
        <div
          style={{
            position: 'absolute',
            top: -10,
            width: 260,
            height: 260,
            borderRadius: '50%',
            border: '6px solid #FF7A00',
            transform: `scale(${ring1Scale})`,
            opacity: ring1Opacity,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -10,
            width: 260,
            height: 260,
            borderRadius: '50%',
            border: '3px solid #4ADE80',
            transform: `scale(${ring2Scale})`,
            opacity: ring2Opacity,
          }}
        />

        {/* Rotating Halo + Official Logo Emblem with Specular Sweep */}
        <div style={{ position: 'relative', width: 248, height: 248, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg
            viewBox="0 0 280 280"
            style={{
              position: 'absolute',
              inset: -24,
              width: 296,
              height: 296,
              transform: `rotate(${frame * 1.1}deg)`,
              opacity: logoOpacity,
            }}
          >
            <circle cx={140} cy={140} r={132} stroke="#FF7A00" strokeWidth={4} strokeDasharray="16 14" fill="none" opacity={0.7} />
          </svg>

          <div
            style={{
              position: 'relative',
              width: 236,
              height: 236,
              borderRadius: 34,
              border: '6px solid #FF7A00',
              overflow: 'hidden',
              backgroundColor: '#17120F',
              boxShadow: '0 0 70px rgba(255,122,0,0.48), 0 14px 0 #17120F',
              transform: `scale(${logoScale}) rotate(${logoRotate}deg)`,
              opacity: logoOpacity,
            }}
          >
            <img
              src="/kernel-forge-logo.png"
              alt="Kernel Forge"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {/* Diagonal Specular Light Sweep */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.48) 50%, transparent 75%)',
                transform: `translateX(${sweepX}%)`,
              }}
            />
          </div>
        </div>

        {/* Masked Kinetic Wordmark */}
        <div style={{ marginTop: 28, textAlign: 'center' }}>
          <div style={{ opacity: subtitleOpacity, color: '#4ADE80', fontSize: 15, fontWeight: 800, letterSpacing: '0.28em', textTransform: 'uppercase' }}>
            Université de Yaoundé I · Collectif Open Source
          </div>
          <div style={{ overflow: 'hidden', marginTop: 6 }}>
            <div
              style={{
                transform: `translateY(${titleY}%)`,
                fontSize: 66,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: '#FBF4E8',
                lineHeight: 1.05,
              }}
            >
              KERNEL <span style={{ color: '#FF7A00' }}>FORGE</span>
            </div>
          </div>

          {/* Staggered Tagline Pills */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 18 }}>
            {tagWords.map((word, idx) => {
              const pillSpring = spring({
                frame: Math.max(0, frame - (92 + idx * 10)),
                fps,
                config: { damping: 14, stiffness: 200 },
              })
              return (
                <div
                  key={word}
                  style={{
                    backgroundColor: tagColors[idx].bg,
                    color: tagColors[idx].fg,
                    border: '3px solid #17120F',
                    borderRadius: 999,
                    padding: '6px 20px',
                    fontSize: 18,
                    fontWeight: 900,
                    transform: `scale(${pillSpring})`,
                    opacity: pillSpring,
                    boxShadow: '0 4px 0 #17120F',
                  }}
                >
                  {word}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  )
}
