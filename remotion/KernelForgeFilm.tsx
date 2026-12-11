import React from 'react'
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'
import {
  VIDEO_CAST,
  VIDEO_CHAPTERS,
  VIDEO_TOTAL_SECONDS,
  formatTime,
  getActiveCue,
  type KerniPose,
  type SpeakerId,
} from '@/lib/data/video-script'
import { LogoRevealScene } from './LogoRevealScene'
import { StudioScenery } from './StudioScenery'

export const FILM_FPS = 30
export const FILM_DURATION_FRAMES = VIDEO_TOTAL_SECONDS * FILM_FPS

const KERNI_IMG: Record<KerniPose, string> = {
  waving: '/arch/waving.webp',
  pointing: '/arch/pointing.webp',
  coding: '/arch/coding.webp',
  fixing: '/arch/fixing.webp',
}

type MemberPose = 'waving' | 'speaking' | 'coding' | 'roundtable'

const MEMBER_IDS: Exclude<SpeakerId, 'kerni'>[] = [
  'ravel',
  'aliya',
  'judith',
  'william',
  'sandra',
  'hassane',
  'aristide',
  'marcel',
  'juvenal',
  'ange',
  'pierre',
  'charles',
]

const SVG_ONLY_MEMBERS = new Set<Exclude<SpeakerId, 'kerni'>>(['pierre', 'charles'])

function memberPoseSrc(id: Exclude<SpeakerId, 'kerni'>, pose: MemberPose) {
  if (SVG_ONLY_MEMBERS.has(id)) return `/avatars/cartoon/${id}.svg`
  return `/avatars/cartoon/${id}-${pose}.webp`
}

const VoiceBars: React.FC<{ frame: number; active: boolean }> = ({ frame, active }) => (
  <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 3, height: 16 }}>
    {[0, 1.4, 2.8].map((offset, i) => {
      const h = active ? 4 + Math.abs(Math.sin(frame * 0.28 + offset)) * 12 : 4
      return (
        <span
          key={i}
          style={{
            width: 4,
            height: h,
            borderRadius: 99,
            backgroundColor: '#FF7A00',
            display: 'block',
          }}
        />
      )
    })}
  </span>
)

export type KernelForgeFilmProps = {
  showCaptions?: boolean
}

export const KernelForgeFilm: React.FC<KernelForgeFilmProps> = ({ showCaptions = true }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const timeSec = frame / fps

  const activeCue = getActiveCue(timeSec)
  const activeChapter = VIDEO_CHAPTERS[activeCue.chapterIndex] ?? VIDEO_CHAPTERS[0]
  const speaker = VIDEO_CAST[activeCue.speakerId]
  const featuredMember = activeCue.featuredMemberId ? VIDEO_CAST[activeCue.featuredMemberId] : null

  const chapterStartFrame = activeChapter.startSec * fps
  const localChapterFrame = Math.max(0, frame - chapterStartFrame)
  const cueStartFrame = activeCue.startSec * fps
  const localCueFrame = Math.max(0, frame - cueStartFrame)

  // Logo Reveal (00:00 -> 00:12)
  if (activeCue.scene === 'logo-reveal') {
    return (
      <AbsoluteFill>
        <LogoRevealScene />
        {showCaptions && (
          <div
            style={{
              position: 'absolute',
              left: 48,
              right: 48,
              bottom: 24,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(23,18,15,0.9)',
                border: '2px solid rgba(255,255,255,0.18)',
                borderRadius: 12,
                padding: '8px 18px',
                color: '#FBF4E8',
                fontSize: 18,
                fontWeight: 700,
                fontFamily: 'system-ui, -apple-system, sans-serif',
              }}
            >
              <span style={{ color: '#FF9F43' }}>Kerni :</span> {activeCue.text}
            </div>
          </div>
        )}
      </AbsoluteFill>
    )
  }

  // Deterministic entrance springs
  const enterSpring = spring({
    frame: localChapterFrame,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.9 },
  })
  const cueSpring = spring({
    frame: localCueFrame,
    fps,
    config: { damping: 16, stiffness: 180 },
  })

  // Animated pose for featured member
  const featuredPose: MemberPose = (() => {
    if (!activeCue.featuredMemberId) return 'waving'
    if (activeCue.speakerId === 'kerni') return 'waving'
    const cueElapsed = timeSec - activeCue.startSec
    if (activeCue.kerniPose === 'coding' && cueElapsed > 6) return 'coding'
    return Math.floor(cueElapsed / 4) % 2 === 0 ? 'speaking' : 'coding'
  })()

  // Speaking bounce physics
  const kerniSpeaking = activeCue.speakerId === 'kerni'
  const kerniBounceY = kerniSpeaking ? -Math.abs(Math.sin(frame * 0.22)) * 16 : -Math.abs(Math.sin(frame * 0.08)) * 5
  const kerniTilt = kerniSpeaking ? Math.sin(frame * 0.18) * 3 : 0
  const kerniShadowScale = interpolate(kerniBounceY, [-16, 0], [0.74, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  const memberSpeaking = Boolean(featuredMember && activeCue.speakerId === featuredMember.id)
  const memberBounceY = memberSpeaking ? -Math.abs(Math.sin(frame * 0.23)) * 16 : -Math.abs(Math.sin(frame * 0.09)) * 5
  const memberTilt = memberSpeaking ? Math.sin(frame * 0.19) * 2.5 : 0
  const memberShadowScale = interpolate(memberBounceY, [-16, 0], [0.74, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, sans-serif', color: '#FBF4E8' }}>
      {/* Animated 2D Illustrated Studio Scenery */}
      <StudioScenery scene={activeCue.scene} pole={featuredMember?.pole} />

      {/* Top Studio Broadcast Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: '18px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(180deg, rgba(18,14,12,0.88) 0%, rgba(18,14,12,0) 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#FF7A00',
              color: '#17120F',
              border: '3px solid #17120F',
              borderRadius: 999,
              padding: '5px 14px',
              fontSize: 14,
              fontWeight: 900,
              boxShadow: '0 3px 0 #17120F',
            }}
          >
            <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#17120F', opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.15)) }} />
            KERNEL FORGE STUDIO · 20:00
          </span>
          <span
            style={{
              backgroundColor: 'rgba(23,18,15,0.82)',
              border: '2px solid rgba(255,255,255,0.18)',
              borderRadius: 999,
              padding: '5px 14px',
              fontSize: 14,
              fontWeight: 700,
              color: '#F2E5D0',
            }}
          >
            Chapitre {activeChapter.index + 1}/{VIDEO_CHAPTERS.length} — {activeChapter.title}
          </span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 900, color: '#FF9F43', fontFamily: 'monospace' }}>
          {formatTime(timeSec)} / 20:00
        </div>
      </div>

      {/* INTRO / OUTRO STAGE */}
      {(activeCue.scene === 'intro' || activeCue.scene === 'outro') && (
        <div
          style={{
            position: 'absolute',
            inset: '76px 56px 84px',
            display: 'grid',
            gridTemplateColumns: '0.88fr 1.12fr',
            alignItems: 'center',
            gap: 44,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `translateX(${interpolate(enterSpring, [0, 1], [-120, 0])}px)`,
              opacity: enterSpring,
            }}
          >
            <img
              src={KERNI_IMG[activeCue.kerniPose]}
              alt="Kerni"
              style={{
                width: 310,
                height: 310,
                objectFit: 'contain',
                transform: `translateY(${kerniBounceY}px) rotate(${kerniTilt}deg)`,
                filter: 'drop-shadow(0 14px 0 rgba(0,0,0,0.45))',
              }}
            />
            <div
              style={{
                width: 170,
                height: 16,
                borderRadius: '50%',
                backgroundColor: 'rgba(0,0,0,0.52)',
                transform: `scaleX(${kerniShadowScale})`,
                marginTop: 4,
              }}
            />
            <div
              style={{
                marginTop: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#FF9F43',
                color: '#17120F',
                border: '3px solid #17120F',
                borderRadius: 999,
                padding: '5px 16px',
                fontSize: 15,
                fontWeight: 900,
              }}
            >
              Kerni · Mascotte officielle <VoiceBars frame={frame} active={kerniSpeaking} />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              transform: `translateY(${interpolate(cueSpring, [0, 1], [18, 0])}px)`,
              opacity: cueSpring,
            }}
          >
            {activeCue.captionTitle && (
              <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.02em' }}>
                {activeCue.captionTitle}
              </div>
            )}
            <div
              style={{
                backgroundColor: '#FBF4E8',
                color: '#17120F',
                border: '4px solid #17120F',
                borderRadius: 24,
                padding: '22px 26px',
                fontSize: 22,
                fontWeight: 600,
                lineHeight: 1.48,
                boxShadow: '0 8px 0 #17120F',
              }}
            >
              {activeCue.text}
            </div>
            {activeCue.highlights && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {activeCue.highlights.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      backgroundColor: '#4ADE80',
                      color: '#17120F',
                      border: '3px solid #17120F',
                      borderRadius: 999,
                      padding: '6px 16px',
                      fontSize: 15,
                      fontWeight: 900,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {activeCue.scene === 'outro' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10, marginTop: 6 }}>
                {MEMBER_IDS.map((id) => (
                  <img
                    key={id}
                    src={memberPoseSrc(id, 'waving')}
                    alt={VIDEO_CAST[id].shortName}
                    style={{
                      width: '100%',
                      aspectRatio: '1/1',
                      objectFit: 'cover',
                      borderRadius: 14,
                      border: '3px solid #FBF4E8',
                      backgroundColor: '#FBF4E8',
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MEMBER PRESENTATION STAGE */}
      {activeCue.scene === 'member' && featuredMember && activeCue.featuredMemberId && (
        <div
          style={{
            position: 'absolute',
            inset: '78px 44px 86px',
            display: 'grid',
            gridTemplateColumns: '0.68fr 1.38fr 0.94fr',
            alignItems: 'center',
            gap: 28,
          }}
        >
          {/* Kerni Left */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `translateX(${interpolate(enterSpring, [0, 1], [-100, 0])}px)`,
              opacity: enterSpring * (kerniSpeaking ? 1 : 0.85),
            }}
          >
            <img
              src={KERNI_IMG[activeCue.kerniPose]}
              alt="Kerni"
              style={{
                width: 225,
                height: 225,
                objectFit: 'contain',
                transform: `translateY(${kerniBounceY}px) rotate(${kerniTilt}deg)`,
                filter: 'drop-shadow(0 12px 0 rgba(0,0,0,0.45))',
              }}
            />
            <div
              style={{
                width: 130,
                height: 14,
                borderRadius: '50%',
                backgroundColor: 'rgba(0,0,0,0.52)',
                transform: `scaleX(${kerniShadowScale})`,
              }}
            />
            <span
              style={{
                marginTop: 10,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                backgroundColor: 'rgba(23,18,15,0.85)',
                border: '2px solid rgba(255,255,255,0.2)',
                borderRadius: 999,
                padding: '4px 14px',
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              Kerni <VoiceBars frame={frame} active={kerniSpeaking} />
            </span>
          </div>

          {/* Center Speech Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span
                style={{
                  backgroundColor: '#FF7A00',
                  color: '#17120F',
                  border: '3px solid #17120F',
                  borderRadius: 999,
                  padding: '4px 14px',
                  fontSize: 14,
                  fontWeight: 900,
                }}
              >
                {featuredMember.pole}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  backgroundColor: 'rgba(23,18,15,0.8)',
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#FF9F43',
                }}
              >
                {kerniSpeaking ? 'Kerni présente…' : `${featuredMember.shortName} parle`}
                <VoiceBars frame={frame} active />
              </span>
            </div>
            <div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.06, letterSpacing: '-0.02em' }}>
              {featuredMember.name}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#4ADE80' }}>{featuredMember.role}</div>
            <div
              style={{
                backgroundColor: '#FBF4E8',
                color: '#17120F',
                border: '4px solid #17120F',
                borderRadius: 22,
                padding: '18px 22px',
                fontSize: 19,
                fontWeight: 600,
                lineHeight: 1.45,
                boxShadow: '0 8px 0 #17120F',
                transform: `translateY(${interpolate(cueSpring, [0, 1], [14, 0])}px)`,
                opacity: cueSpring,
              }}
            >
              {activeCue.text}
            </div>
            {activeCue.highlights && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {activeCue.highlights.map((h) => (
                  <span
                    key={h}
                    style={{
                      backgroundColor: 'rgba(23,18,15,0.86)',
                      border: '2px solid rgba(255,255,255,0.22)',
                      borderRadius: 999,
                      padding: '4px 12px',
                      fontSize: 13,
                      fontWeight: 700,
                      color: '#F2E5D0',
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Featured Member Right */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `translateX(${interpolate(enterSpring, [0, 1], [120, 0])}px)`,
              opacity: enterSpring,
            }}
          >
            <div
              style={{
                width: 280,
                height: 280,
                borderRadius: 34,
                border: memberSpeaking ? '6px solid #FF7A00' : '5px solid rgba(251,244,232,0.55)',
                backgroundColor: '#FBF4E8',
                padding: 6,
                overflow: 'hidden',
                boxShadow: memberSpeaking
                  ? '0 0 42px rgba(255,122,0,0.5), 0 10px 0 #17120F'
                  : '0 10px 0 #17120F',
                transform: `translateY(${memberBounceY}px) rotate(${memberTilt}deg)`,
              }}
            >
              <img
                src={memberPoseSrc(activeCue.featuredMemberId, featuredPose)}
                alt={featuredMember.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 26 }}
              />
            </div>
            <div
              style={{
                width: 170,
                height: 16,
                borderRadius: '50%',
                backgroundColor: 'rgba(0,0,0,0.52)',
                transform: `scaleX(${memberShadowScale})`,
                marginTop: 8,
              }}
            />
            <span
              style={{
                marginTop: 10,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#4ADE80',
                color: '#17120F',
                border: '3px solid #17120F',
                borderRadius: 999,
                padding: '5px 16px',
                fontSize: 15,
                fontWeight: 900,
                boxShadow: '0 4px 0 #17120F',
              }}
            >
              {featuredMember.shortName} <VoiceBars frame={frame} active={memberSpeaking} />
            </span>
          </div>
        </div>
      )}

      {/* ROUNDTABLE FINALE STAGE */}
      {activeCue.scene === 'roundtable' && (
        <div
          style={{
            position: 'absolute',
            inset: '74px 42px 82px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              backgroundColor: '#4ADE80',
              color: '#17120F',
              border: '3px solid #17120F',
              borderRadius: 999,
              padding: '6px 20px',
              fontSize: 15,
              fontWeight: 900,
              boxShadow: '0 4px 0 #17120F',
            }}
          >
            ✦ Table ronde finale — Toute la team échange avec Kerni
          </div>

          <div
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: 12,
              alignItems: 'end',
            }}
          >
            {(['kerni', ...MEMBER_IDS] as SpeakerId[]).map((id, idx) => {
              const isSpeaking = activeCue.speakerId === id
              const member = VIDEO_CAST[id]
              const src =
                id === 'kerni'
                  ? KERNI_IMG[activeCue.kerniPose]
                  : memberPoseSrc(id, isSpeaking ? 'speaking' : 'roundtable')
              const bounce = isSpeaking
                ? -Math.abs(Math.sin(frame * 0.24)) * 14
                : -Math.abs(Math.sin(frame * 0.08 + idx)) * 4
              const tilt = isSpeaking ? Math.sin(frame * 0.2) * 3 : 0
              return (
                <div
                  key={id}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: 6,
                    borderRadius: 18,
                    border: isSpeaking ? '4px solid #FF7A00' : '2px solid rgba(255,255,255,0.18)',
                    backgroundColor: isSpeaking ? 'rgba(255,122,0,0.24)' : 'rgba(23,18,15,0.72)',
                    transform: `translateY(${bounce}px) rotate(${tilt}deg) scale(${isSpeaking ? 1.09 : 0.94})`,
                    boxShadow: isSpeaking ? '0 0 28px rgba(255,122,0,0.5)' : 'none',
                    zIndex: isSpeaking ? 10 : 1,
                  }}
                >
                  {isSpeaking && (
                    <span
                      style={{
                        position: 'absolute',
                        top: -11,
                        right: -4,
                        backgroundColor: '#FF7A00',
                        color: '#17120F',
                        border: '2px solid #17120F',
                        borderRadius: 999,
                        padding: '1px 8px',
                        fontSize: 10,
                        fontWeight: 900,
                      }}
                    >
                      LIVE
                    </span>
                  )}
                  <img
                    src={src}
                    alt={member.shortName}
                    style={{
                      width: '100%',
                      aspectRatio: '1/1',
                      objectFit: 'cover',
                      borderRadius: 12,
                      backgroundColor: '#FBF4E8',
                    }}
                  />
                  <span style={{ marginTop: 4, fontSize: 12, fontWeight: 800, color: '#FBF4E8', whiteSpace: 'nowrap' }}>
                    {member.shortName}
                  </span>
                </div>
              )
            })}
          </div>

          <div
            style={{
              width: '100%',
              maxWidth: 960,
              backgroundColor: '#FBF4E8',
              color: '#17120F',
              border: '4px solid #FF7A00',
              borderRadius: 22,
              padding: '16px 24px',
              boxShadow: '0 8px 0 #17120F',
              transform: `translateY(${interpolate(cueSpring, [0, 1], [12, 0])}px)`,
              opacity: cueSpring,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#C84B00' }}>
              {speaker.name} — {speaker.role}
            </div>
            <div style={{ marginTop: 4, fontSize: 19, fontWeight: 600, lineHeight: 1.42 }}>{activeCue.text}</div>
          </div>
        </div>
      )}

      {/* SUBTITLES BAR */}
      {showCaptions && (
        <div
          style={{
            position: 'absolute',
            left: 44,
            right: 44,
            bottom: 18,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              maxWidth: 1080,
              backgroundColor: 'rgba(18,14,12,0.9)',
              border: '1.5px solid rgba(255,255,255,0.16)',
              borderRadius: 10,
              padding: '7px 16px',
              fontSize: 16,
              fontWeight: 700,
              color: '#FBF4E8',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            <span style={{ color: '#FF9F43' }}>{speaker.shortName} :</span> {activeCue.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  )
}
