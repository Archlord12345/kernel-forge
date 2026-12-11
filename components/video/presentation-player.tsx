'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Captions,
  FastForward,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { Sticker } from '@/components/ui/sticker'
import { AnimatedScenery } from '@/components/video/animated-scenery'
import {
  VIDEO_CAST,
  VIDEO_CHAPTERS,
  VIDEO_CUES,
  VIDEO_TOTAL_SECONDS,
  formatTime,
  getActiveCue,
  type KerniPose,
  type SpeakerId,
} from '@/lib/data/video-script'
import { cn } from '@/lib/utils'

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

const SPEEDS = [1, 1.25, 1.5, 2] as const

function VoiceWave({ active }: { active: boolean }) {
  return (
    <span className="inline-flex h-4 items-end gap-0.5" aria-hidden="true">
      {[0, 0.15, 0.3].map((delay, i) => (
        <motion.span
          key={i}
          animate={active ? { height: ['25%', '100%', '35%'] } : { height: '25%' }}
          transition={{ duration: 0.55, delay, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
          className="w-1 rounded-full bg-forge"
        />
      ))}
    </span>
  )
}

export function PresentationPlayer() {
  const reduced = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const [timeSec, setTimeSec] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [showCaptions, setShowCaptions] = useState(true)
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const lastSpokenCueRef = useRef<string | null>(null)
  const logoSfxPlayedRef = useRef(false)

  const activeCue = useMemo(() => getActiveCue(timeSec), [timeSec])
  const activeChapter = VIDEO_CHAPTERS[activeCue.chapterIndex] ?? VIDEO_CHAPTERS[0]
  const speaker = VIDEO_CAST[activeCue.speakerId]
  const featuredMember = activeCue.featuredMemberId ? VIDEO_CAST[activeCue.featuredMemberId] : null

  // Web Audio cinematic forge impact SFX for the opening logo reveal
  useEffect(() => {
    if (activeCue.scene !== 'logo-reveal' || !playing || muted) {
      if (activeCue.scene !== 'logo-reveal') logoSfxPlayedRef.current = false
      return
    }
    if (logoSfxPlayedRef.current || timeSec > 2) return
    logoSfxPlayedRef.current = true
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      const ctx = new AudioCtx()
      const now = ctx.currentTime

      // Rising forge ignition sweep
      const sweepOsc = ctx.createOscillator()
      const sweepGain = ctx.createGain()
      sweepOsc.type = 'sawtooth'
      sweepOsc.frequency.setValueAtTime(90, now)
      sweepOsc.frequency.exponentialRampToValueAtTime(340, now + 0.9)
      sweepGain.gain.setValueAtTime(0.001, now)
      sweepGain.gain.linearRampToValueAtTime(0.06, now + 0.75)
      sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.95)
      sweepOsc.connect(sweepGain).connect(ctx.destination)
      sweepOsc.start(now)
      sweepOsc.stop(now + 1.0)

      // Deep anvil impact drop at 0.9s
      const boomOsc = ctx.createOscillator()
      const boomGain = ctx.createGain()
      boomOsc.type = 'sine'
      boomOsc.frequency.setValueAtTime(150, now + 0.9)
      boomOsc.frequency.exponentialRampToValueAtTime(42, now + 1.8)
      boomGain.gain.setValueAtTime(0.001, now + 0.88)
      boomGain.gain.linearRampToValueAtTime(0.18, now + 0.92)
      boomGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9)
      boomOsc.connect(boomGain).connect(ctx.destination)
      boomOsc.start(now + 0.88)
      boomOsc.stop(now + 1.95)

      // Bright forge chord shimmer at 1.2s
      ;[523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, now + 1.15 + i * 0.08)
        g.gain.setValueAtTime(0.001, now + 1.15 + i * 0.08)
        g.gain.linearRampToValueAtTime(0.04, now + 1.25 + i * 0.08)
        g.gain.exponentialRampToValueAtTime(0.001, now + 2.5)
        osc.connect(g).connect(ctx.destination)
        osc.start(now + 1.15 + i * 0.08)
        osc.stop(now + 2.55)
      })
    } catch {
      // AudioContext blocked or unsupported
    }
  }, [activeCue.scene, playing, muted, timeSec])

  // Determine animated pose for the featured member based on cue & playback pulse
  const featuredPose: MemberPose = useMemo(() => {
    if (!activeCue.featuredMemberId) return 'waving'
    if (activeCue.speakerId === 'kerni') return 'waving'
    const cueElapsed = timeSec - activeCue.startSec
    if (activeCue.kerniPose === 'coding' && cueElapsed > 6) return 'coding'
    return Math.floor(cueElapsed / 4) % 2 === 0 ? 'speaking' : 'coding'
  }, [activeCue, timeSec])

  // Playback timer
  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const id = window.setInterval(() => {
      const now = performance.now()
      const delta = ((now - last) / 1000) * speed
      last = now
      setTimeSec((prev) => {
        const next = prev + delta
        if (next >= VIDEO_TOTAL_SECONDS) {
          setPlaying(false)
          return VIDEO_TOTAL_SECONDS
        }
        return next
      })
    }, 100)
    return () => window.clearInterval(id)
  }, [playing, speed])

  // Web Speech API French narration synced to active cue
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const synth = window.speechSynthesis

    if (!playing || muted) {
      synth.cancel()
      if (!playing) lastSpokenCueRef.current = null
      return
    }

    if (lastSpokenCueRef.current === activeCue.id) return
    lastSpokenCueRef.current = activeCue.id

    synth.cancel()
    const utter = new SpeechSynthesisUtterance(activeCue.text)
    utter.lang = 'fr-FR'
    utter.pitch = speaker.pitch
    utter.rate = Math.min(2, speaker.rate * speed)
    const frVoice = synth.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('fr'))
    if (frVoice) utter.voice = frVoice
    synth.speak(utter)
  }, [activeCue, playing, muted, speed, speaker])

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  // Fullscreen listener
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const seekTo = useCallback((sec: number) => {
    const clamped = Math.max(0, Math.min(VIDEO_TOTAL_SECONDS, sec))
    lastSpokenCueRef.current = null
    setTimeSec(clamped)
  }, [])

  const jumpChapter = useCallback(
    (index: number) => {
      const target = VIDEO_CHAPTERS[Math.max(0, Math.min(VIDEO_CHAPTERS.length - 1, index))]
      if (!target) return
      lastSpokenCueRef.current = null
      setTimeSec(target.startSec)
      setPlaying(true)
    },
    [],
  )

  const togglePlay = useCallback(() => {
    if (timeSec >= VIDEO_TOTAL_SECONDS - 0.5) {
      lastSpokenCueRef.current = null
      setTimeSec(0)
      setPlaying(true)
      return
    }
    setPlaying((p) => !p)
  }, [timeSec])

  const toggleFullscreen = useCallback(async () => {
    if (!stageRef.current) return
    if (document.fullscreenElement) await document.exitFullscreen()
    else await stageRef.current.requestFullscreen()
  }, [])

  const cycleSpeed = useCallback(() => {
    setSpeed((current) => {
      const idx = SPEEDS.indexOf(current)
      return SPEEDS[(idx + 1) % SPEEDS.length]
    })
  }, [])

  const progressPct = (timeSec / VIDEO_TOTAL_SECONDS) * 100

  return (
    <div className="space-y-12">
      {/* MAIN VIDEO PLAYER */}
      <div
        ref={stageRef}
        className={cn(
          'sticker overflow-hidden bg-ink text-paper',
          isFullscreen && 'flex h-screen w-screen flex-col rounded-none border-0',
        )}
      >
        {/* 16:9 ANIMATED STAGE */}
        <div
          className={cn(
            'relative w-full overflow-hidden bg-ink select-none',
            isFullscreen ? 'flex-1' : 'aspect-video',
          )}
        >
          {/* Animated 2D Illustrated Studio Scenery per Scene & Pôle */}
          <AnimatedScenery
            scene={activeCue.scene}
            pole={featuredMember?.pole}
            playing={playing}
            reduced={Boolean(reduced)}
          />

          {/* Top Studio HUD */}
          <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 bg-gradient-to-b from-ink/90 via-ink/50 to-transparent px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-forge px-3 py-1 font-display text-xs font-extrabold text-ink shadow-hard-sm">
                <span className={cn('h-2 w-2 rounded-full bg-ink', playing && 'animate-pulse')} />
                {playing ? 'EN LECTURE' : 'PRÊT'} · 20:00
              </span>
              <span className="hidden rounded-full border border-paper/20 bg-ink/80 px-3 py-1 font-display text-xs font-bold text-sand sm:inline-flex">
                Chapitre {activeChapter.index + 1}/{VIDEO_CHAPTERS.length} — {activeChapter.title}
              </span>
            </div>
            <div className="flex items-center gap-2 font-pixel text-[11px] text-ember">
              <span>{formatTime(timeSec)}</span>
              <span className="text-sand/50">/</span>
              <span className="text-sand/80">20:00</span>
            </div>
          </div>

          {/* SCENE CONTENT */}
          <div className="relative z-10 flex h-full w-full items-center justify-center px-4 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-16">
            <AnimatePresence mode="wait">
              {/* OPENING LOGO REVEAL SCENE (00:00 -> 00:12) */}
              {activeCue.scene === 'logo-reveal' && (
                <motion.div
                  key="logo-reveal-scene"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 1.06 }}
                  transition={{ duration: 0.45 }}
                  className="relative flex w-full max-w-4xl flex-col items-center justify-center text-center"
                >
                  {/* Expanding Forge Shockwave Rings */}
                  {!reduced && (
                    <>
                      <motion.div
                        initial={{ scale: 0.3, opacity: 0.9 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ duration: 1.8, delay: 0.7, ease: 'easeOut' }}
                        className="pointer-events-none absolute h-48 w-48 rounded-full border-4 border-forge sm:h-64 sm:w-64"
                        aria-hidden="true"
                      />
                      <motion.div
                        initial={{ scale: 0.4, opacity: 0.7 }}
                        animate={{ scale: 1.9, opacity: 0 }}
                        transition={{ duration: 2.1, delay: 1.0, ease: 'easeOut' }}
                        className="pointer-events-none absolute h-48 w-48 rounded-full border-2 border-creeper sm:h-64 sm:w-64"
                        aria-hidden="true"
                      />
                    </>
                  )}

                  {/* Rotating Dashed Forge Halo + Logo Slam */}
                  <div className="relative flex items-center justify-center">
                    <motion.div
                      animate={reduced ? undefined : { rotate: 360 }}
                      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                      className="pointer-events-none absolute -inset-5 rounded-full border-2 border-dashed border-forge/60 sm:-inset-7"
                      aria-hidden="true"
                    />
                    <motion.div
                      initial={reduced ? false : { scale: 0.25, rotate: -14, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.35 }}
                      className="relative overflow-hidden rounded-3xl border-4 border-forge bg-ink shadow-[0_0_60px_rgba(255,122,0,0.45)]"
                    >
                      <img
                        src="/kernel-forge-logo.png"
                        alt="Logo officiel Kernel Forge"
                        className="h-36 w-36 object-cover sm:h-48 sm:w-48 md:h-56 md:w-56"
                      />
                    </motion.div>
                  </div>

                  {/* Kinetic Tagline Lockup */}
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 1.0 }}
                    className="mt-5 space-y-2"
                  >
                    <p className="font-pixel text-[10px] uppercase tracking-[0.25em] text-creeper sm:text-xs">
                      Université de Yaoundé I · Collectif Open Source
                    </p>
                    <h2 className="font-display text-3xl font-extrabold tracking-tight text-paper sm:text-5xl">
                      KERNEL <span className="text-forge">FORGE</span>
                    </h2>
                    <div className="flex items-center justify-center gap-2 pt-1">
                      {['CODE.', 'FORGE.', 'IMPACT.'].map((word, idx) => (
                        <motion.span
                          key={word}
                          initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.4 + idx * 0.25, type: 'spring', stiffness: 320, damping: 20 }}
                          className={cn(
                            'rounded-full border-2 border-ink px-3 py-0.5 font-display text-xs font-extrabold sm:text-sm',
                            idx === 0 && 'bg-paper text-ink',
                            idx === 1 && 'bg-forge text-ink',
                            idx === 2 && 'bg-creeper text-ink',
                          )}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* INTRO / OUTRO SCENE */}
              {(activeCue.scene === 'intro' || activeCue.scene === 'outro') && (
                <motion.div
                  key={`stage-${activeCue.scene}-${activeCue.id}`}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="grid w-full max-w-5xl items-center gap-6 md:grid-cols-[0.9fr_1.1fr]"
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      animate={playing && !reduced ? { y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] } : {}}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative"
                    >
                      <div className="absolute -inset-4 rounded-full bg-forge/25 blur-2xl" aria-hidden="true" />
                      <img
                        src={KERNI_IMG[activeCue.kerniPose]}
                        alt="Kerni, mascotte de Kernel Forge"
                        className="relative h-40 w-40 object-contain drop-shadow-[0_12px_0_rgba(0,0,0,0.45)] sm:h-56 sm:w-56 md:h-64 md:w-64"
                      />
                    </motion.div>
                    <span className="mt-2 rounded-full border-2 border-ink bg-ember px-3 py-0.5 font-display text-xs font-extrabold text-ink">
                      Kerni · Mascotte officielle
                    </span>
                  </div>

                  <div className="space-y-4 text-center md:text-left">
                    {activeCue.captionTitle && (
                      <h2 className="font-display text-2xl font-extrabold leading-tight text-paper sm:text-4xl">
                        {activeCue.captionTitle}
                      </h2>
                    )}
                    <div className="rounded-2xl border-2 border-forge bg-paper p-4 text-left text-sm font-medium leading-6 text-ink shadow-hard sm:p-5 sm:text-base sm:leading-7">
                      {activeCue.text}
                    </div>
                    {activeCue.highlights && (
                      <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                        {activeCue.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border-2 border-ink bg-creeper px-3 py-1 font-display text-xs font-extrabold text-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {activeCue.scene === 'outro' && (
                      <div className="grid grid-cols-6 gap-2 pt-2">
                        {MEMBER_IDS.map((id) => (
                          <img
                            key={id}
                            src={memberPoseSrc(id, 'waving')}
                            alt={VIDEO_CAST[id].shortName}
                            className="aspect-square w-full rounded-xl border-2 border-paper/40 bg-paper object-cover"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* MEMBER PRESENTATION SCENE */}
              {activeCue.scene === 'member' && featuredMember && activeCue.featuredMemberId && (
                <motion.div
                  key={`member-${activeCue.featuredMemberId}`}
                  initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  className="grid w-full max-w-5xl items-center gap-4 md:grid-cols-[0.7fr_1.4fr_0.9fr]"
                >
                  {/* Kerni Host — animated entrance + floor shadow */}
                  <motion.div
                    initial={reduced ? false : { x: -70, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                    className="hidden flex-col items-center md:flex"
                  >
                    <motion.img
                      src={KERNI_IMG[activeCue.kerniPose]}
                      alt="Kerni présente"
                      animate={
                        playing && activeCue.speakerId === 'kerni' && !reduced
                          ? { y: [0, -12, 0], rotate: [-2, 3, -2], scale: [1, 1.06, 1] }
                          : playing && !reduced
                            ? { y: [0, -4, 0], scale: 0.94 }
                            : { y: 0, scale: 0.94 }
                      }
                      transition={{ duration: activeCue.speakerId === 'kerni' ? 1.1 : 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      className={cn(
                        'h-40 w-40 object-contain drop-shadow-[0_10px_0_rgba(0,0,0,0.4)] transition-opacity',
                        activeCue.speakerId === 'kerni' ? 'opacity-100' : 'opacity-80',
                      )}
                    />
                    <motion.div
                      animate={playing && activeCue.speakerId === 'kerni' && !reduced ? { scaleX: [1, 0.78, 1] } : { scaleX: 0.9 }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-3 w-24 rounded-full bg-black/50 blur-[2px]"
                      aria-hidden="true"
                    />
                    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-0.5 font-display text-[11px] font-bold text-sand ring-1 ring-paper/15">
                      Kerni <VoiceWave active={playing && activeCue.speakerId === 'kerni'} />
                    </span>
                  </motion.div>

                  {/* Speech Bubble + Highlights */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border-2 border-ink bg-forge px-3 py-0.5 font-display text-xs font-extrabold text-ink shadow-hard-sm">
                        {featuredMember.pole}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-2.5 py-0.5 font-display text-xs font-bold text-ember">
                        {activeCue.speakerId === 'kerni' ? 'Kerni présente…' : `${featuredMember.shortName} parle`}
                        <VoiceWave active={playing} />
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-extrabold leading-tight text-paper drop-shadow sm:text-3xl">
                      {featuredMember.name}
                    </h2>
                    <p className="font-display text-xs font-bold text-creeper sm:text-sm">{featuredMember.role}</p>
                    <motion.div
                      key={activeCue.id}
                      initial={reduced ? false : { opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      className="relative rounded-2xl border-2 border-ink bg-paper p-3.5 text-xs font-medium leading-5 text-ink shadow-hard sm:p-4 sm:text-sm sm:leading-6"
                    >
                      {activeCue.text}
                    </motion.div>
                    {activeCue.highlights && (
                      <div className="flex flex-wrap gap-1.5">
                        {activeCue.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-paper/25 bg-ink/85 px-2.5 py-0.5 font-display text-[11px] font-bold text-sand"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Featured Member Cartoon Character — bouncy hop entrance + pose animation + floor shadow */}
                  <motion.div
                    initial={reduced ? false : { x: 90, opacity: 0, rotate: 4 }}
                    animate={{ x: 0, opacity: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 170, damping: 16 }}
                    className="flex flex-col items-center"
                  >
                    <motion.div
                      animate={
                        playing && activeCue.speakerId === featuredMember.id && !reduced
                          ? { y: [0, -11, 0], rotate: [-1.5, 2, -1.5], scale: [1, 1.04, 1] }
                          : playing && !reduced
                            ? { y: [0, -4, 0] }
                            : { y: 0 }
                      }
                      transition={{ duration: activeCue.speakerId === featuredMember.id ? 1.05 : 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      className={cn(
                        'relative overflow-hidden rounded-3xl border-4 bg-paper p-1 shadow-hard transition-all',
                        activeCue.speakerId === featuredMember.id
                          ? 'border-forge ring-4 ring-forge/45'
                          : 'border-paper/50',
                      )}
                    >
                      <motion.img
                        key={featuredPose}
                        initial={reduced ? false : { opacity: 0.6, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25 }}
                        src={memberPoseSrc(activeCue.featuredMemberId, featuredPose)}
                        alt={`Avatar cartoon de ${featuredMember.name}`}
                        className="h-36 w-36 rounded-2xl object-cover sm:h-48 sm:w-48 md:h-56 md:w-56"
                      />
                    </motion.div>
                    <motion.div
                      animate={playing && activeCue.speakerId === featuredMember.id && !reduced ? { scaleX: [1, 0.76, 1] } : { scaleX: 0.92 }}
                      transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
                      className="mt-1 h-3 w-28 rounded-full bg-black/50 blur-[2px]"
                      aria-hidden="true"
                    />
                    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-creeper px-3 py-0.5 font-display text-xs font-extrabold text-ink shadow-hard-sm">
                      {featuredMember.shortName} <VoiceWave active={playing && activeCue.speakerId === featuredMember.id} />
                    </span>
                  </motion.div>
                </motion.div>
              )}

              {/* ROUNDTABLE FINALE SCENE (ALL 12 + KERNI) */}
              {activeCue.scene === 'roundtable' && (
                <motion.div
                  key="roundtable-scene"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? undefined : { opacity: 0 }}
                  className="flex w-full max-w-5xl flex-col items-center gap-4"
                >
                  <div className="flex items-center gap-2 rounded-full border-2 border-ink bg-creeper px-3.5 py-1 font-display text-xs font-extrabold text-ink">
                    <Sparkles className="h-3.5 w-3.5" /> Table ronde finale — Toute l’équipe échange avec Kerni
                  </div>

                  {/* Semicircle / Studio Grid of all 13 cartoon characters around the roundtable */}
                  <div className="grid w-full grid-cols-5 gap-2 sm:grid-cols-7 sm:gap-2.5">
                    {(['kerni', ...MEMBER_IDS] as SpeakerId[]).map((id, idx) => {
                      const isSpeaking = activeCue.speakerId === id
                      const member = VIDEO_CAST[id]
                      const src =
                        id === 'kerni'
                          ? KERNI_IMG[activeCue.kerniPose]
                          : memberPoseSrc(id, isSpeaking ? 'speaking' : 'roundtable')
                      return (
                        <motion.div
                          key={id}
                          animate={
                            isSpeaking && playing && !reduced
                              ? { y: [0, -10, 0], rotate: [-2, 2, -2], scale: 1.1 }
                              : playing && !reduced
                                ? { y: [0, idx % 2 === 0 ? -3 : -2, 0], scale: 0.94 }
                                : { y: 0, scale: isSpeaking ? 1.06 : 0.94 }
                          }
                          transition={{
                            duration: isSpeaking ? 0.95 : 2.2 + (idx % 3) * 0.4,
                            repeat: playing ? Infinity : 0,
                            ease: 'easeInOut',
                          }}
                          className={cn(
                            'relative flex flex-col items-center rounded-2xl border-2 p-1 transition-all',
                            isSpeaking
                              ? 'z-10 border-forge bg-forge/25 ring-2 ring-forge shadow-[0_0_24px_rgba(255,122,0,0.45)]'
                              : 'border-paper/15 bg-ink-2/75 opacity-85',
                          )}
                        >
                          {isSpeaking && (
                            <span className="absolute -right-1 -top-2 rounded-full border border-ink bg-forge px-1.5 py-0.5 font-display text-[9px] font-extrabold text-ink shadow-hard-sm">
                              LIVE
                            </span>
                          )}
                          <img
                            src={src}
                            alt={member.shortName}
                            className="aspect-square w-full rounded-xl bg-paper object-cover"
                          />
                          <span className="mt-1 truncate font-display text-[10px] font-extrabold text-paper">
                            {member.shortName}
                          </span>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Active Roundtable Dialogue Bubble */}
                  <motion.div
                    key={activeCue.id}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-3xl rounded-2xl border-2 border-forge bg-paper p-3.5 text-ink shadow-hard sm:p-4"
                  >
                    <p className="font-display text-xs font-extrabold uppercase tracking-wider text-forge-deep">
                      {speaker.name} — {speaker.role}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-5 sm:text-sm sm:leading-6">{activeCue.text}</p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* SUBTITLES BAR */}
          {showCaptions && (
            <div className="pointer-events-none absolute inset-x-4 bottom-3 z-20 flex justify-center sm:bottom-4">
              <p className="max-w-3xl truncate rounded-lg bg-ink/90 px-3.5 py-1.5 text-center font-display text-xs font-bold text-paper ring-1 ring-paper/15 sm:text-sm">
                <span className="text-ember">{speaker.shortName} :</span> {activeCue.text}
              </p>
            </div>
          )}

          {/* BIG PLAY OVERLAY BEFORE START */}
          {!playing && timeSec === 0 && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Lancer la présentation vidéo de 20 minutes"
              className="group absolute inset-0 z-30 flex flex-col items-center justify-center bg-ink/55 backdrop-blur-[2px] transition-colors hover:bg-ink/45"
            >
              <span className="grid h-20 w-20 place-items-center rounded-full border-4 border-ink bg-forge text-ink shadow-hard transition-transform duration-200 group-hover:scale-110 sm:h-24 sm:w-24">
                <Play className="ml-1 h-9 w-9 fill-current sm:h-11 sm:w-11" />
              </span>
              <span className="mt-4 rounded-full border-2 border-ink bg-paper px-4 py-1.5 font-display text-sm font-extrabold text-ink shadow-hard-sm">
                Lancer le film Kernel Forge (20:00) avec Kerni & l’équipe
              </span>
            </button>
          )}
        </div>

        {/* CONTROL BAR */}
        <div className="border-t-2 border-paper/15 bg-ink-2 px-4 py-3 sm:px-6 sm:py-4">
          {/* Interactive Timeline with Chapter Ticks */}
          <div className="relative mb-3">
            <input
              type="range"
              min={0}
              max={VIDEO_TOTAL_SECONDS}
              step={1}
              value={Math.floor(timeSec)}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Position dans la vidéo"
              className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-paper/15 accent-forge"
              style={{
                background: `linear-gradient(to right, #FF7A00 ${progressPct}%, rgba(255,255,255,0.16) ${progressPct}%)`,
              }}
            />
            <div className="pointer-events-none relative mt-1 flex justify-between font-pixel text-[10px] text-sand/60">
              <span>00:00 · Logo Reveal</span>
              <span className="hidden sm:inline">09:00 · Développeurs</span>
              <span className="hidden md:inline">16:30 · Table ronde</span>
              <span>20:00</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="press inline-flex h-10 items-center gap-2 rounded-xl border-2 border-ink bg-forge px-3.5 font-display text-sm font-extrabold text-ink shadow-hard-sm"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                <span className="hidden sm:inline">{playing ? 'Pause' : timeSec >= VIDEO_TOTAL_SECONDS ? 'Rejouer' : 'Lecture'}</span>
              </button>
              <button
                type="button"
                onClick={() => jumpChapter(activeChapter.index - 1)}
                title="Chapitre précédent"
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/20 bg-ink text-paper hover:border-forge hover:text-forge"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => seekTo(timeSec - 15)}
                title="Reculer de 15s"
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/20 bg-ink text-paper hover:border-forge hover:text-forge"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => seekTo(timeSec + 15)}
                title="Avancer de 15s"
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/20 bg-ink text-paper hover:border-forge hover:text-forge"
              >
                <FastForward className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpChapter(activeChapter.index + 1)}
                title="Chapitre suivant"
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/20 bg-ink text-paper hover:border-forge hover:text-forge"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={cycleSpeed}
                title="Vitesse de lecture"
                className="h-10 rounded-xl border border-paper/20 bg-ink px-3 font-display text-xs font-extrabold text-paper hover:border-forge hover:text-forge"
              >
                {speed}x
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                title={muted ? 'Activer la voix off' : 'Couper la voix off'}
                className={cn(
                  'inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 font-display text-xs font-bold',
                  muted
                    ? 'border-paper/20 bg-ink text-sand/60'
                    : 'border-creeper/60 bg-creeper/15 text-creeper',
                )}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                <span className="hidden sm:inline">{muted ? 'Muet' : 'Voix off'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCaptions((c) => !c)}
                title="Sous-titres"
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-xl border',
                  showCaptions
                    ? 'border-forge bg-forge/20 text-forge'
                    : 'border-paper/20 bg-ink text-sand/60',
                )}
              >
                <Captions className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                title="Plein écran"
                className="grid h-10 w-10 place-items-center rounded-xl border border-paper/20 bg-ink text-paper hover:border-forge hover:text-forge"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 15 CHAPTERS NAVIGATION */}
      <section aria-labelledby="chapters-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="chapters-heading" className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Chapitres de la vidéo (20 min)
            </h2>
            <p className="mt-1 text-smoke">Clique sur n’importe quel chapitre pour sauter directement à Kerni, un membre ou la table ronde finale.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_CHAPTERS.map((chapter) => {
            const isCurrent = chapter.index === activeChapter.index
            const thumb = chapter.featuredMemberId
              ? memberPoseSrc(chapter.featuredMemberId, 'waving')
              : '/arch/waving.webp'
            return (
              <button
                key={chapter.index}
                type="button"
                onClick={() => jumpChapter(chapter.index)}
                className={cn(
                  'sticker-sm flex items-center gap-3.5 p-3 text-left transition-all hover:-translate-y-0.5',
                  isCurrent ? 'bg-forge text-ink' : 'bg-paper hover:bg-paper-2',
                )}
              >
                <img
                  src={thumb}
                  alt={chapter.title}
                  className="h-14 w-14 shrink-0 rounded-xl border-2 border-ink bg-paper object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-pixel text-[10px] opacity-75">
                      {formatTime(chapter.startSec)} – {formatTime(chapter.endSec)}
                    </span>
                    {isCurrent && <span className="rounded-full bg-ink px-2 py-0.5 font-display text-[10px] font-extrabold text-forge">EN COURS</span>}
                  </div>
                  <p className="mt-0.5 truncate font-display text-sm font-extrabold">{chapter.title}</p>
                  <p className={cn('truncate text-xs', isCurrent ? 'text-ink/80' : 'text-smoke')}>{chapter.subtitle}</p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* CARTOON CAST GALLERY */}
      <section aria-labelledby="cast-heading">
        <div className="mb-6">
          <h2 id="cast-heading" className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Le casting cartoon façon Kerni
          </h2>
          <p className="mt-1 text-smoke">
            Chaque membre possède son avatar illustré et 4 poses animées (accueil, présentation, code, table ronde) dans le style de notre mascotte robot.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {MEMBER_IDS.map((id) => {
            const member = VIDEO_CAST[id]
            const chapter = VIDEO_CHAPTERS.find((c) => c.featuredMemberId === id)
            return (
              <Sticker key={id} as="article" hover className="flex flex-col overflow-hidden bg-paper">
                <div className="border-b-2 border-ink bg-paper-2 p-3">
                  <img
                    src={memberPoseSrc(id, 'waving')}
                    alt={`Avatar cartoon de ${member.name}`}
                    className="mx-auto aspect-square w-32 rounded-2xl border-2 border-ink bg-paper object-cover shadow-hard-sm"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-display text-base font-extrabold leading-tight">{member.name}</p>
                  <p className="mt-1 text-xs font-bold text-forge-deep">{member.pole}</p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-sand pt-3">
                    {chapter && (
                      <button
                        type="button"
                        onClick={() => {
                          jumpChapter(chapter.index)
                          stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border-2 border-ink bg-forge px-2.5 py-1 font-display text-xs font-extrabold text-ink hover:bg-ember"
                      >
                        <Play className="h-3 w-3 fill-current" /> {formatTime(chapter.startSec)}
                      </button>
                    )}
                    <Link
                      href={`/team/${id}`}
                      className="inline-flex items-center gap-1 font-display text-xs font-extrabold text-ink hover:text-forge-deep"
                    >
                      CV <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Sticker>
            )
          })}
        </div>
      </section>
    </div>
  )
}
