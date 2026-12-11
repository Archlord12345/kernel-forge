'use client'

import { motion } from 'framer-motion'
import type { SceneMode } from '@/lib/data/video-script'

type SceneryProps = {
  scene: SceneMode
  pole?: string
  playing: boolean
  reduced: boolean
}

const SPARKS = [
  { x: '12%', delay: 0, dur: 3.4, size: 6 },
  { x: '24%', delay: 0.9, dur: 4.1, size: 8 },
  { x: '38%', delay: 1.5, dur: 3.2, size: 5 },
  { x: '56%', delay: 0.4, dur: 3.8, size: 7 },
  { x: '72%', delay: 1.2, dur: 4.3, size: 6 },
  { x: '86%', delay: 0.7, dur: 3.5, size: 9 },
]

export function AnimatedScenery({ scene, pole, playing, reduced }: SceneryProps) {
  const animate = playing && !reduced

  // 1. LOGO REVEAL — Forge Furnace & Giant Rotating Gears
  if (scene === 'logo-reveal') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#120E0C]" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(circle at 50% 52%, rgba(255,122,0,0.34) 0%, rgba(23,18,15,0.92) 65%)',
          }}
        />
        {/* Rotating background gears */}
        <svg viewBox="0 0 1280 720" className="absolute inset-0 h-full w-full opacity-25">
          <motion.g
            animate={animate ? { rotate: 360 } : undefined}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '180px', originY: '160px' }}
          >
            <circle cx="180" cy="160" r="110" stroke="#FF7A00" strokeWidth="18" strokeDasharray="28 18" fill="none" />
            <circle cx="180" cy="160" r="55" stroke="#FF7A00" strokeWidth="10" fill="none" />
          </motion.g>
          <motion.g
            animate={animate ? { rotate: -360 } : undefined}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '1110px', originY: '560px' }}
          >
            <circle cx="1110" cy="560" r="140" stroke="#4ADE80" strokeWidth="20" strokeDasharray="34 20" fill="none" />
            <circle cx="1110" cy="560" r="70" stroke="#4ADE80" strokeWidth="10" fill="none" />
          </motion.g>
        </svg>
        {/* Rising Forge Embers */}
        {SPARKS.map((s, idx) => (
          <motion.span
            key={idx}
            initial={{ y: '105%', opacity: 0 }}
            animate={animate ? { y: '-10%', opacity: [0, 1, 1, 0] } : { y: '70%', opacity: 0.4 }}
            transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeOut' }}
            style={{ left: s.x, width: s.size, height: s.size }}
            className="absolute bottom-0 rounded-full bg-forge shadow-[0_0_12px_#FF7A00]"
          />
        ))}
      </div>
    )
  }

  // 2. ROUNDTABLE — Talk-Show / Podcast Studio with Curved Wooden Table & Neon Sign
  if (scene === 'roundtable') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#18131A]" aria-hidden="true">
        {/* Studio Spotlights */}
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="rt-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1824" />
              <stop offset="100%" stopColor="#120E16" />
            </linearGradient>
            <linearGradient id="spot-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1280" height="720" fill="url(#rt-wall)" />
          {/* Acoustic wood panels on studio back wall */}
          {[80, 140, 200, 1020, 1080, 1140].map((x) => (
            <rect key={x} x={x} y="60" width="28" height="440" rx="6" fill="#2A2130" opacity="0.7" />
          ))}
          {/* Animated spotlight cones */}
          <motion.polygon
            points="320,0 140,720 500,720"
            fill="url(#spot-beam)"
            animate={animate ? { opacity: [0.55, 0.9, 0.55] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.polygon
            points="960,0 780,720 1140,720"
            fill="url(#spot-beam)"
            animate={animate ? { opacity: [0.85, 0.45, 0.85] } : undefined}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Studio Floor */}
          <rect x="0" y="530" width="1280" height="190" fill="#110D13" />
          <line x1="0" y1="530" x2="1280" y2="530" stroke="#FF7A00" strokeWidth="3" opacity="0.4" />
          {/* Curved Wooden Podcast Table Silhouette at bottom */}
          <ellipse cx="640" cy="675" rx="560" ry="125" fill="#3B2618" stroke="#17120F" strokeWidth="8" />
          <ellipse cx="640" cy="665" rx="535" ry="105" fill="#523420" stroke="#FF7A00" strokeWidth="3" opacity="0.85" />
        </svg>
      </div>
    )
  }

  // 3. MEMBER SCENE — 4 Distinct Animated Studio Sets by Pôle
  if (scene === 'member') {
    const isSecurity = pole?.includes('Sécurité')
    const isDesign = pole?.includes('Design')
    const isCEO = pole?.includes('Direction')

    if (isSecurity) {
      // Cyber SOC & Server Room
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B1218]" aria-hidden="true">
          <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <rect width="1280" height="720" fill="#0B1218" />
            {/* Perspective cyber floor */}
            <rect x="0" y="545" width="1280" height="175" fill="#101B24" />
            <line x1="0" y1="545" x2="1280" y2="545" stroke="#38BDF8" strokeWidth="3" opacity="0.45" />
            {/* Server Racks Left & Right */}
            {[60, 190, 970, 1100].map((rx, idx) => (
              <g key={rx}>
                <rect x={rx} y="120" width="106" height="425" rx="10" fill="#14222E" stroke="#1E3446" strokeWidth="4" />
                {[150, 210, 270, 330, 390, 450].map((ry, j) => (
                  <g key={ry}>
                    <rect x={rx + 14} y={ry} width="78" height="36" rx="5" fill="#0D1720" />
                    <motion.circle
                      cx={rx + 28}
                      cy={ry + 18}
                      r="5"
                      fill={(idx + j) % 2 === 0 ? '#4ADE80' : '#38BDF8'}
                      animate={animate ? { opacity: [0.25, 1, 0.25] } : undefined}
                      transition={{ duration: 1.4 + (j % 3) * 0.4, repeat: Infinity }}
                    />
                    <rect x={rx + 44} y={ry + 14} width="36" height="8" rx="4" fill="#1E3446" />
                  </g>
                ))}
              </g>
            ))}
            {/* Animated Security Radar in center back */}
            <circle cx="640" cy="310" r="170" stroke="#4ADE80" strokeWidth="2" opacity="0.18" fill="none" />
            <circle cx="640" cy="310" r="110" stroke="#38BDF8" strokeWidth="2" opacity="0.22" fill="none" />
            <motion.line
              x1="640"
              y1="310"
              x2="640"
              y2="140"
              stroke="#4ADE80"
              strokeWidth="4"
              opacity="0.45"
              animate={animate ? { rotate: 360 } : undefined}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '640px', originY: '310px' }}
            />
          </svg>
        </div>
      )
    }

    if (isDesign) {
      // Creative Design & Marketing Studio
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#231815]" aria-hidden="true">
          <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <rect width="1280" height="720" fill="#231815" />
            {/* Warm Studio Floor */}
            <rect x="0" y="548" width="1280" height="172" fill="#32211B" />
            <line x1="0" y1="548" x2="1280" y2="548" stroke="#FF8A3D" strokeWidth="4" opacity="0.55" />
            {/* Floating Moodboard / Color Swatches */}
            <motion.g
              animate={animate ? { y: [0, -10, 0] } : undefined}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="90" y="135" width="160" height="200" rx="18" fill="#FBF4E8" opacity="0.12" stroke="#FF8A3D" strokeWidth="3" />
              <circle cx="138" cy="185" r="20" fill="#FF7A00" opacity="0.7" />
              <circle cx="196" cy="185" r="20" fill="#4ADE80" opacity="0.7" />
              <circle cx="138" cy="242" r="20" fill="#FBBF24" opacity="0.7" />
              <circle cx="196" cy="242" r="20" fill="#F472B6" opacity="0.7" />
            </motion.g>
            {/* Animated Bezier Curve & Artboard on right */}
            <motion.g
              animate={animate ? { y: [0, 10, 0] } : undefined}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="1010" y="130" width="190" height="220" rx="18" fill="#FBF4E8" opacity="0.1" stroke="#4ADE80" strokeWidth="3" />
              <path d="M1040 280 Q1105 160 1170 250" stroke="#FF7A00" strokeWidth="5" fill="none" strokeDasharray="8 6" />
              <circle cx="1040" cy="280" r="8" fill="#4ADE80" />
              <circle cx="1170" cy="250" r="8" fill="#4ADE80" />
            </motion.g>
          </svg>
        </div>
      )
    }

    if (isCEO) {
      // Direction & CEO — Architect Command Bridge
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#17120F]" aria-hidden="true">
          <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <rect width="1280" height="720" fill="#17120F" />
            {/* Panoramic Window with Yaoundé Sunset Glow */}
            <rect x="120" y="88" width="1040" height="390" rx="24" fill="#241913" stroke="#FF7A00" strokeWidth="4" opacity="0.8" />
            <circle cx="640" cy="360" r="180" fill="#FF7A00" opacity="0.16" />
            {/* Blueprint Architecture Grid inside window */}
            {[260, 440, 640, 840, 1020].map((x) => (
              <line key={x} x1={x} y1="88" x2={x} y2="478" stroke="#FF7A00" strokeWidth="1.5" opacity="0.14" />
            ))}
            {[180, 280, 380].map((y) => (
              <line key={y} x1="120" y1={y} x2="1160" y2={y} stroke="#FF7A00" strokeWidth="1.5" opacity="0.14" />
            ))}
            {/* Studio Floor */}
            <rect x="0" y="545" width="1280" height="175" fill="#211813" />
            <line x1="0" y1="545" x2="1280" y2="545" stroke="#FF7A00" strokeWidth="4" opacity="0.6" />
          </svg>
        </div>
      )
    }

    // Default Member Set: Développeurs & Produits — Dev Lab with Scrolling Code & Monitors
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#111714]" aria-hidden="true">
        <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="1280" height="720" fill="#111714" />
          {/* Ambient green & orange LED strip */}
          <rect x="100" y="96" width="1080" height="8" rx="4" fill="#4ADE80" opacity="0.4" />
          {/* Left & Right Wall Code Monitors */}
          {[80, 990].map((mx, idx) => (
            <g key={mx}>
              <rect x={mx} y="150" width="210" height="150" rx="14" fill="#19231E" stroke="#4ADE80" strokeWidth="3" opacity="0.85" />
              {[180, 206, 232, 258].map((ly, j) => (
                <motion.rect
                  key={ly}
                  x={mx + 22}
                  y={ly}
                  width={90 + ((idx + j) % 3) * 32}
                  height="12"
                  rx="6"
                  fill={j % 2 === 0 ? '#4ADE80' : '#FF7A00'}
                  opacity="0.65"
                  animate={animate ? { opacity: [0.35, 0.9, 0.35] } : undefined}
                  transition={{ duration: 1.8 + j * 0.3, repeat: Infinity }}
                />
              ))}
            </g>
          ))}
          {/* Studio Floor */}
          <rect x="0" y="545" width="1280" height="175" fill="#18221D" />
          <line x1="0" y1="545" x2="1280" y2="545" stroke="#4ADE80" strokeWidth="3.5" opacity="0.55" />
        </svg>
      </div>
    )
  }

  // 4. INTRO & OUTRO — Kernel Forge Campus Workshop (UY1 Yaoundé)
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#191412]" aria-hidden="true">
      <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="uy1-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#261C17" />
            <stop offset="100%" stopColor="#16110E" />
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#uy1-sky)" />
        {/* Large Workshop Arch Windows */}
        {[120, 490, 860].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="92" width="300" height="340" rx="22" fill="#221914" stroke="#3B2B22" strokeWidth="5" />
            <line x1={wx + 150} y1="92" x2={wx + 150} y2="432" stroke="#3B2B22" strokeWidth="4" />
            <line x1={wx} y1="262" x2={wx + 300} y2="262" stroke="#3B2B22" strokeWidth="4" />
          </g>
        ))}
        {/* Studio Wooden Floor */}
        <rect x="0" y="540" width="1280" height="180" fill="#2A1E17" />
        <line x1="0" y1="540" x2="1280" y2="540" stroke="#FF7A00" strokeWidth="4" opacity="0.65" />
      </svg>
      {/* Floating warm forge sparks */}
      {SPARKS.map((s, idx) => (
        <motion.span
          key={idx}
          initial={{ y: '100%', opacity: 0 }}
          animate={animate ? { y: '10%', opacity: [0, 0.7, 0] } : { opacity: 0.25 }}
          transition={{ duration: s.dur + 1, delay: s.delay, repeat: Infinity, ease: 'easeOut' }}
          style={{ left: s.x, width: s.size, height: s.size }}
          className="absolute bottom-8 rounded-full bg-ember/80"
        />
      ))}
    </div>
  )
}
