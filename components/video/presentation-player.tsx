'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Player, type PlayerRef } from '@remotion/player'
import { ArrowUpRight, Captions, Play, Volume2, VolumeX } from 'lucide-react'
import { Sticker } from '@/components/ui/sticker'
import {
  VIDEO_CAST,
  VIDEO_CHAPTERS,
  formatTime,
  getActiveCue,
  type SpeakerId,
} from '@/lib/data/video-script'
import { FILM_DURATION_FRAMES, FILM_FPS, KernelForgeFilm } from '@/remotion/KernelForgeFilm'
import { cn } from '@/lib/utils'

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

function memberThumbSrc(id: Exclude<SpeakerId, 'kerni'>) {
  if (SVG_ONLY_MEMBERS.has(id)) return `/avatars/cartoon/${id}.svg`
  return `/avatars/cartoon/${id}-waving.webp`
}

export function PresentationPlayer() {
  const playerRef = useRef<PlayerRef>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [showCaptions, setShowCaptions] = useState(true)
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25 | 1.5 | 2>(1)

  const lastSpokenCueRef = useRef<string | null>(null)
  const logoSfxPlayedRef = useRef(false)

  const timeSec = frame / FILM_FPS
  const activeCue = useMemo(() => getActiveCue(timeSec), [timeSec])
  const activeChapter = VIDEO_CHAPTERS[activeCue.chapterIndex] ?? VIDEO_CHAPTERS[0]
  const speaker = VIDEO_CAST[activeCue.speakerId]

  // Subscribe to Remotion Player events
  useEffect(() => {
    const player = playerRef.current
    if (!player) return
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => setPlaying(false)
    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      setFrame(e.detail.frame)
    }
    player.addEventListener('play', onPlay)
    player.addEventListener('pause', onPause)
    player.addEventListener('ended', onEnded)
    player.addEventListener('frameupdate', onFrameUpdate)
    return () => {
      player.removeEventListener('play', onPlay)
      player.removeEventListener('pause', onPause)
      player.removeEventListener('ended', onEnded)
      player.removeEventListener('frameupdate', onFrameUpdate)
    }
  }, [])

  // Cinematic Web Audio SFX on Logo Reveal opening (00:00 -> 00:03)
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

      const sweep = ctx.createOscillator()
      const sweepGain = ctx.createGain()
      sweep.type = 'sawtooth'
      sweep.frequency.setValueAtTime(90, now)
      sweep.frequency.exponentialRampToValueAtTime(340, now + 0.85)
      sweepGain.gain.setValueAtTime(0.001, now)
      sweepGain.gain.linearRampToValueAtTime(0.055, now + 0.72)
      sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9)
      sweep.connect(sweepGain).connect(ctx.destination)
      sweep.start(now)
      sweep.stop(now + 0.95)

      const boom = ctx.createOscillator()
      const boomGain = ctx.createGain()
      boom.type = 'sine'
      boom.frequency.setValueAtTime(150, now + 0.85)
      boom.frequency.exponentialRampToValueAtTime(42, now + 1.8)
      boomGain.gain.setValueAtTime(0.001, now + 0.83)
      boomGain.gain.linearRampToValueAtTime(0.18, now + 0.88)
      boomGain.gain.exponentialRampToValueAtTime(0.001, now + 1.85)
      boom.connect(boomGain).connect(ctx.destination)
      boom.start(now + 0.83)
      boom.stop(now + 1.9)
    } catch {
      // Ignore audio errors
    }
  }, [activeCue.scene, playing, muted, timeSec])

  // Synchronized French Web Speech narration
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
    utter.rate = Math.min(2, speaker.rate * playbackRate)
    const frVoice = synth.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('fr'))
    if (frVoice) utter.voice = frVoice
    synth.speak(utter)
  }, [activeCue, playing, muted, playbackRate, speaker])

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const jumpChapter = useCallback((index: number) => {
    const target = VIDEO_CHAPTERS[Math.max(0, Math.min(VIDEO_CHAPTERS.length - 1, index))]
    if (!target || !playerRef.current) return
    lastSpokenCueRef.current = null
    playerRef.current.seekTo(target.startSec * FILM_FPS)
    playerRef.current.play()
  }, [])

  const cycleSpeed = useCallback(() => {
    const speeds = [1, 1.25, 1.5, 2] as const
    setPlaybackRate((prev) => speeds[(speeds.indexOf(prev) + 1) % speeds.length])
  }, [])

  return (
    <div className="space-y-12">
      {/* REMOTION MOTION-DESIGN PLAYER */}
      <div ref={containerRef} className="sticker overflow-hidden bg-ink text-paper">
        <div className="relative w-full bg-ink">
          <Player
            ref={playerRef}
            component={KernelForgeFilm}
            inputProps={{ showCaptions }}
            durationInFrames={FILM_DURATION_FRAMES}
            fps={FILM_FPS}
            compositionWidth={1280}
            compositionHeight={720}
            playbackRate={playbackRate}
            controls
            showVolumeControls={false}
            allowFullscreen
            clickToPlay
            style={{ width: '100%', aspectRatio: '16 / 9', display: 'block' }}
          />
        </div>

        {/* Studio Utility Bar (Voix Off, Sous-titres, Vitesse, Badge Remotion) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-paper/15 bg-ink-2 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-forge px-3 py-1 font-display text-xs font-extrabold text-ink shadow-hard-sm">
              Remotion 30 FPS · Motion Design
            </span>
            <span className="font-display text-xs font-bold text-sand">
              Chapitre {activeChapter.index + 1}/{VIDEO_CHAPTERS.length} · {activeChapter.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={cycleSpeed}
              className="h-9 rounded-xl border border-paper/20 bg-ink px-3 font-display text-xs font-extrabold text-paper hover:border-forge hover:text-forge"
            >
              {playbackRate}x
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 font-display text-xs font-bold',
                muted ? 'border-paper/20 bg-ink text-sand/60' : 'border-creeper/60 bg-creeper/15 text-creeper',
              )}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span>{muted ? 'Muet' : 'Voix off FR'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCaptions((c) => !c)}
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 font-display text-xs font-bold',
                showCaptions ? 'border-forge bg-forge/20 text-forge' : 'border-paper/20 bg-ink text-sand/60',
              )}
            >
              <Captions className="h-4 w-4" />
              <span className="hidden sm:inline">Sous-titres</span>
            </button>
          </div>
        </div>
      </div>

      {/* 15 CHAPTERS NAVIGATION */}
      <section aria-labelledby="chapters-heading">
        <div className="mb-5">
          <h2 id="chapters-heading" className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Chapitres de la vidéo (20 min)
          </h2>
          <p className="mt-1 text-smoke">
            Clique sur n’importe quel chapitre pour lancer directement le Logo Reveal, Kerni, un membre ou la table ronde finale.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEO_CHAPTERS.map((chapter) => {
            const isCurrent = chapter.index === activeChapter.index
            const thumb =
              chapter.index === 0
                ? '/kernel-forge-logo.png'
                : chapter.featuredMemberId
                  ? memberThumbSrc(chapter.featuredMemberId)
                  : '/arch/waving.webp'
            return (
              <button
                key={chapter.index}
                type="button"
                onClick={() => {
                  jumpChapter(chapter.index)
                  containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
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
                    {isCurrent && (
                      <span className="rounded-full bg-ink px-2 py-0.5 font-display text-[10px] font-extrabold text-forge">
                        EN COURS
                      </span>
                    )}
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
            Chaque membre possède son avatar illustré et ses poses animées dans le moteur Remotion, dans le style de notre mascotte robot.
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
                    src={memberThumbSrc(id)}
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
                          containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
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
