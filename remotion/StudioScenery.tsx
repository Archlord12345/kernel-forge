import React from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'
import type { SceneMode } from '@/lib/data/video-script'

type Props = {
  scene: SceneMode
  pole?: string
}

export const StudioScenery: React.FC<Props> = ({ scene, pole }) => {
  const frame = useCurrentFrame()

  // ROUNDTABLE — Podcast / Talk-Show Studio with Moving Spotlights & Curved Wooden Table
  if (scene === 'roundtable') {
    const spot1 = 0.5 + 0.35 * Math.sin(frame * 0.04)
    const spot2 = 0.5 + 0.35 * Math.cos(frame * 0.035)
    return (
      <AbsoluteFill style={{ backgroundColor: '#16111B' }}>
        <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="rem-spot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1280" height="720" fill="#18121E" />
          {[72, 128, 184, 1068, 1124, 1180].map((x) => (
            <rect key={x} x={x} y="54" width="26" height="445" rx="6" fill="#2A2033" opacity="0.75" />
          ))}
          <polygon points="310,0 110,720 510,720" fill="url(#rem-spot)" opacity={spot1} />
          <polygon points="970,0 770,720 1170,720" fill="url(#rem-spot)" opacity={spot2} />
          <rect x="0" y="532" width="1280" height="188" fill="#100C14" />
          <line x1="0" y1="532" x2="1280" y2="532" stroke="#FF7A00" strokeWidth="3" opacity="0.45" />
          <ellipse cx="640" cy="680" rx="570" ry="125" fill="#3B2618" stroke="#17120F" strokeWidth="8" />
          <ellipse cx="640" cy="670" rx="545" ry="105" fill="#543622" stroke="#FF7A00" strokeWidth="3" opacity="0.85" />
        </svg>
      </AbsoluteFill>
    )
  }

  // MEMBER SETS BY POLE
  if (scene === 'member') {
    if (pole?.includes('Sécurité')) {
      const radarAngle = (frame * 2.4) % 360
      return (
        <AbsoluteFill style={{ backgroundColor: '#0B1218' }}>
          <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
            <rect width="1280" height="720" fill="#0B1218" />
            <rect x="0" y="548" width="1280" height="172" fill="#101C26" />
            <line x1="0" y1="548" x2="1280" y2="548" stroke="#38BDF8" strokeWidth="3.5" opacity="0.5" />
            {[56, 184, 984, 1112].map((rx, idx) => (
              <g key={rx}>
                <rect x={rx} y="116" width="106" height="432" rx="10" fill="#13222E" stroke="#1E3548" strokeWidth="4" />
                {[146, 206, 266, 326, 386, 446].map((ry, j) => {
                  const blink = 0.25 + 0.75 * Math.abs(Math.sin(frame * 0.08 + idx + j))
                  return (
                    <g key={ry}>
                      <rect x={rx + 14} y={ry} width="78" height="36" rx="5" fill="#0C1720" />
                      <circle cx={rx + 28} cy={ry + 18} r="5.5" fill={(idx + j) % 2 === 0 ? '#4ADE80' : '#38BDF8'} opacity={blink} />
                      <rect x={rx + 44} y={ry + 14} width="36" height="8" rx="4" fill="#1E3548" />
                    </g>
                  )
                })}
              </g>
            ))}
            <circle cx="640" cy="310" r="175" stroke="#4ADE80" strokeWidth="2" opacity="0.2" fill="none" />
            <circle cx="640" cy="310" r="115" stroke="#38BDF8" strokeWidth="2" opacity="0.24" fill="none" />
            <g transform={`rotate(${radarAngle} 640 310)`}>
              <line x1="640" y1="310" x2="640" y2="135" stroke="#4ADE80" strokeWidth="4" opacity="0.55" />
            </g>
          </svg>
        </AbsoluteFill>
      )
    }

    if (pole?.includes('Design')) {
      const floatA = Math.sin(frame * 0.05) * 10
      const floatB = Math.cos(frame * 0.045) * 10
      return (
        <AbsoluteFill style={{ backgroundColor: '#231815' }}>
          <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
            <rect width="1280" height="720" fill="#231815" />
            <rect x="0" y="548" width="1280" height="172" fill="#32211B" />
            <line x1="0" y1="548" x2="1280" y2="548" stroke="#FF8A3D" strokeWidth="4" opacity="0.55" />
            <g transform={`translate(0 ${floatA})`}>
              <rect x="82" y="132" width="164" height="204" rx="18" fill="#FBF4E8" opacity="0.12" stroke="#FF8A3D" strokeWidth="3" />
              <circle cx="132" cy="184" r="21" fill="#FF7A00" opacity="0.8" />
              <circle cx="192" cy="184" r="21" fill="#4ADE80" opacity="0.8" />
              <circle cx="132" cy="244" r="21" fill="#FBBF24" opacity="0.8" />
              <circle cx="192" cy="244" r="21" fill="#F472B6" opacity="0.8" />
            </g>
            <g transform={`translate(0 ${floatB})`}>
              <rect x="1014" y="128" width="190" height="220" rx="18" fill="#FBF4E8" opacity="0.1" stroke="#4ADE80" strokeWidth="3" />
              <path d="M1044 282 Q1110 158 1174 252" stroke="#FF7A00" strokeWidth="5" fill="none" strokeDasharray="10 6" />
              <circle cx="1044" cy="282" r="8" fill="#4ADE80" />
              <circle cx="1174" cy="252" r="8" fill="#4ADE80" />
            </g>
          </svg>
        </AbsoluteFill>
      )
    }

    if (pole?.includes('Direction')) {
      const sunPulse = 0.14 + 0.06 * Math.sin(frame * 0.05)
      return (
        <AbsoluteFill style={{ backgroundColor: '#17120F' }}>
          <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
            <rect width="1280" height="720" fill="#17120F" />
            <rect x="112" y="86" width="1056" height="394" rx="24" fill="#241913" stroke="#FF7A00" strokeWidth="4" opacity="0.85" />
            <circle cx="640" cy="360" r="190" fill="#FF7A00" opacity={sunPulse} />
            {[260, 450, 640, 830, 1020].map((x) => (
              <line key={x} x1={x} y1="86" x2={x} y2="480" stroke="#FF7A00" strokeWidth="1.5" opacity="0.15" />
            ))}
            {[180, 280, 380].map((y) => (
              <line key={y} x1="112" y1={y} x2="1168" y2={y} stroke="#FF7A00" strokeWidth="1.5" opacity="0.15" />
            ))}
            <rect x="0" y="548" width="1280" height="172" fill="#211813" />
            <line x1="0" y1="548" x2="1280" y2="548" stroke="#FF7A00" strokeWidth="4" opacity="0.65" />
          </svg>
        </AbsoluteFill>
      )
    }

    // Développeurs & Produits — Dev Lab
    return (
      <AbsoluteFill style={{ backgroundColor: '#111714' }}>
        <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
          <rect width="1280" height="720" fill="#111714" />
          <rect x="96" y="94" width="1088" height="8" rx="4" fill="#4ADE80" opacity="0.45" />
          {[76, 994].map((mx, idx) => (
            <g key={mx}>
              <rect x={mx} y="148" width="210" height="152" rx="14" fill="#19231E" stroke="#4ADE80" strokeWidth="3" opacity="0.85" />
              {[178, 204, 230, 256].map((ly, j) => {
                const op = 0.35 + 0.55 * Math.abs(Math.sin(frame * 0.06 + idx + j))
                return (
                  <rect
                    key={ly}
                    x={mx + 22}
                    y={ly}
                    width={86 + ((idx + j) % 3) * 34}
                    height="12"
                    rx="6"
                    fill={j % 2 === 0 ? '#4ADE80' : '#FF7A00'}
                    opacity={op}
                  />
                )
              })}
            </g>
          ))}
          <rect x="0" y="548" width="1280" height="172" fill="#18221D" />
          <line x1="0" y1="548" x2="1280" y2="548" stroke="#4ADE80" strokeWidth="3.5" opacity="0.55" />
        </svg>
      </AbsoluteFill>
    )
  }

  // INTRO / OUTRO — Campus UY1 Workshop
  return (
    <AbsoluteFill style={{ backgroundColor: '#191412' }}>
      <svg viewBox="0 0 1280 720" style={{ width: '100%', height: '100%' }}>
        <rect width="1280" height="720" fill="#1A1411" />
        {[116, 490, 864].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="92" width="300" height="340" rx="22" fill="#231A15" stroke="#3B2B22" strokeWidth="5" />
            <line x1={wx + 150} y1="92" x2={wx + 150} y2="432" stroke="#3B2B22" strokeWidth="4" />
            <line x1={wx} y1="262" x2={wx + 300} y2="262" stroke="#3B2B22" strokeWidth="4" />
          </g>
        ))}
        <rect x="0" y="544" width="1280" height="176" fill="#2A1E17" />
        <line x1="0" y1="544" x2="1280" y2="544" stroke="#FF7A00" strokeWidth="4" opacity="0.65" />
        {[180, 420, 740, 1020].map((sx, idx) => {
          const y = 600 - ((frame * (1.4 + idx * 0.3) + idx * 120) % 520)
          return <circle key={sx} cx={sx} cy={y} r={5} fill="#FF7A00" opacity={0.45} />
        })}
      </svg>
    </AbsoluteFill>
  )
}
