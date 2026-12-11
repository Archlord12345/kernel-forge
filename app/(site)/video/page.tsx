import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { FinalCta } from '@/components/home/final-cta'
import { Mascot } from '@/components/mascot'
import { PageIntro } from '@/components/site/page-intro'
import { Button } from '@/components/ui/button'
import { SpotIcon } from '@/components/ui/spot-icon'
import { PresentationPlayer } from '@/components/video/presentation-player'

export const metadata: Metadata = {
  title: 'Vidéo — Présentation complète de Kernel Forge (20 min)',
  description:
    'Regardez la présentation animée complète de 20 minutes de Kernel Forge animée par notre mascotte robot Kerni, avec les 12 membres en avatars cartoon et leur table ronde finale.',
  alternates: { canonical: '/video' },
  openGraph: {
    title: 'Vidéo de présentation (20 min) — Kernel Forge',
    description: 'Kerni et les 12 membres de Kernel Forge en avatars cartoon vous présentent le collectif, ses 4 pôles, ses projets et débattent en table ronde.',
    url: '/video',
  },
}

export default function VideoPage() {
  return (
    <>
      <PageIntro
        tone="ink"
        title={
          <>
            Kernel Forge en <span className="text-forge">20 minutes</span>, présenté par Kerni.
          </>
        }
        lead="Notre mascotte robot Kerni et les 12 membres du collectif en avatars cartoon vous racontent la Forge : chaque membre se présente puis toute l’équipe échange en table ronde."
        aside={
          <div className="relative mx-auto w-[70%] max-w-xs lg:w-[76%]">
            <div className="absolute inset-x-[10%] bottom-0 top-[16%] rounded-[3rem] border-2 border-ink bg-forge shadow-hard-paper" aria-hidden="true" />
            <Mascot pose="waving" priority className="relative z-10 drop-shadow-[0_14px_0_rgba(23,18,15,0.4)]" sizes="(min-width: 1024px) 26vw, 60vw" />
          </div>
        }
      >
        <Button href="/team" variant="forge" className="shine">
          <SpotIcon name="collab" size={20} /> Voir tous les CV <ArrowRight className="h-4 w-4" />
        </Button>
        <Button href="/projects" variant="ghost-light">
          Explorer les 18 projets
        </Button>
      </PageIntro>

      <section className="section bg-paper">
        <div className="wrap">
          <PresentationPlayer />
        </div>
      </section>

      <FinalCta
        title="Envie d’apparaître dans le prochain épisode ?"
        text="Rejoignez la Forge sur WhatsApp ou Discord : contribuez à un projet et votre avatar cartoon rejoindra l’équipage."
      />
    </>
  )
}
