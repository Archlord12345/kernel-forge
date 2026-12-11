import React from 'react'
import { Composition } from 'remotion'
import { FILM_DURATION_FRAMES, FILM_FPS, KernelForgeFilm } from './KernelForgeFilm'
import { LogoRevealScene } from './LogoRevealScene'

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KernelForgeFilm"
        component={KernelForgeFilm}
        durationInFrames={FILM_DURATION_FRAMES}
        fps={FILM_FPS}
        width={1280}
        height={720}
        defaultProps={{ showCaptions: true }}
      />
      <Composition
        id="LogoReveal"
        component={LogoRevealScene}
        durationInFrames={360}
        fps={FILM_FPS}
        width={1280}
        height={720}
      />
    </>
  )
}
