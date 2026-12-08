import type { ProjectOverride } from '@/lib/supabase'

export type ProjectCategory = 'web' | 'cli' | 'library' | 'other'

export type Project = {
  id: string
  name: string
  description: string
  repoUrl: string
  liveUrl?: string
  featured: boolean
  category: ProjectCategory
  tags: string[]
  image: string | null
  memberId?: string
  memberName?: string
}

export const CATEGORY_LABELS: Record<'all' | ProjectCategory, string> = {
  all: 'Tous',
  web: 'Web',
  cli: 'API & back-end',
  library: 'Bibliothèques & CLI',
  other: 'Mobile & desktop',
}

const UNIFLOW_SCREENSHOT = '/projects/uniflow.webp'

export const PROJECTS: Project[] = [
  { id: 'uniflow', name: 'UniFlow', description: 'Plateforme universitaire modulaire offline-first : documentation, gouvernance et orchestration du produit central.', repoUrl: 'https://github.com/KERNEL-FORGE-G/uniflow', liveUrl: 'https://uniflow.kernelforge.codes/', featured: true, category: 'web', tags: ['éducation', 'offline-first'], image: UNIFLOW_SCREENSHOT },
  { id: 'uniflow-web', name: 'UniFlow Web', description: 'Interface web de la plateforme : cours, présences par QR code, devoirs, notes et bulletins.', repoUrl: 'https://github.com/KERNEL-FORGE-G/uniflow-web', featured: true, category: 'web', tags: ['TypeScript', 'PWA'], image: '/projects/uniflow-web.webp' },
  { id: 'uniflow-mobile', name: 'UniFlow Mobile', description: 'Application Flutter pour Android et iOS, avec navigation native et moteur de synchronisation hors ligne.', repoUrl: 'https://github.com/KERNEL-FORGE-G/uniflow-mobile', featured: true, category: 'other', tags: ['Dart', 'Flutter'], image: '/projects/uniflow-mobile.webp' },
  { id: 'uniflow-desktop', name: 'UniFlow Desktop', description: 'Poste de travail universitaire multiplateforme (Windows, Linux, macOS) avec visioconférence locale et mode hors ligne.', repoUrl: 'https://github.com/KERNEL-FORGE-G/uniflow-desktop', featured: false, category: 'other', tags: ['Flutter', 'Appwrite', 'Desktop'], image: '/projects/uniflow-desktop.webp', memberId: 'ravel', memberName: 'Ravel Nghomsi' },
  { id: 'uniflow-backend', name: 'UniFlow Backend', description: 'API REST NestJS, logique métier, PostgreSQL avec Prisma, RBAC et endpoints de synchronisation offline.', repoUrl: 'https://github.com/KERNEL-FORGE-G/uniflow-backend', featured: true, category: 'cli', tags: ['NestJS', 'PostgreSQL', 'Prisma'], image: '/projects/uniflow-backend.webp' },
  { id: 'uniflow-backend2', name: 'UniFlow Backend 2', description: 'Second backend UniFlow destiné aux comptes qui ne sont pas encore rattachés à une université.', repoUrl: 'https://github.com/KERNEL-FORGE-G/uniflow-backend2', featured: false, category: 'cli', tags: ['TypeScript', 'API'], image: '/projects/uniflow-backend2.webp' },
  { id: 'eco-responsable', name: 'Éco-Responsable', description: 'Plateforme citoyenne de gestion des déchets au Cameroun : signalement, collecte à domicile, tri récompensé et Mobile Money.', repoUrl: 'https://github.com/Archlord12345/Eco-respo', featured: true, category: 'other', tags: ['Flutter', 'Appwrite', 'Mobile Money'], image: '/projects/eco-responsable.webp', memberId: 'ravel', memberName: 'Ravel Nghomsi' },
  { id: 'skipper-360', name: 'Skipper 360', description: 'Superviseur de processus, multiplexeur de terminal et démon système en Rust (Tokio, PTY, sécurité Zeroize), publié sur crates.io.', repoUrl: 'https://github.com/SKJUV/skipper-360', featured: true, category: 'library', tags: ['Rust', 'Tokio', 'crates.io'], image: '/projects/skipper-360.svg', memberId: 'juvenal', memberName: 'Juvenal Sineng' },
  { id: 'bioarena', name: 'BioArena & Éloquence Studio', description: 'App Android native Kotlin/Compose de jeux sociaux et coaching oratoire (SmartSpectra SDK 3.5.0) avec multijoueur LAN via QR code.', repoUrl: 'https://github.com/arispacco/BioArena', featured: true, category: 'other', tags: ['Kotlin', 'Jetpack Compose', 'Ktor'], image: '/projects/bioarena.svg', memberId: 'aristide', memberName: 'Aristide Emctheu' },
  { id: 'nexuspay-ai', name: 'NexusPay AI', description: 'Plateforme d’escrow IA + PayPal pour freelances et commerce agent-to-agent : contrats générés par IA et paiement sécurisé.', repoUrl: 'https://github.com/arispacco/nexuspay-ai', liveUrl: 'https://nexuspay-ai.onrender.com', featured: false, category: 'web', tags: ['Node.js', 'IA', 'PayPal'], image: '/projects/nexuspay-ai.webp', memberId: 'aristide', memberName: 'Aristide Emctheu' },
  { id: 'api-quick', name: 'api-quick', description: 'Moteur HTTP multi-interface haute performance, analyseur statique de routes et atelier TUI d’automatisation d’APIs.', repoUrl: 'https://github.com/SKJUV/api-quick', featured: false, category: 'library', tags: ['TypeScript', 'Node.js', 'CLI / TUI'], image: '/projects/api-quick.webp', memberId: 'juvenal', memberName: 'Juvenal Sineng' },
  { id: 'localmind', name: 'LocalMind', description: 'Framework d’agent IA local et orchestrateur d’outils basé sur le protocole ouvert Model Context Protocol (MCP) et des LLMs locaux.', repoUrl: 'https://github.com/SKJUV/LocalMind', featured: false, category: 'cli', tags: ['Python', 'MCP', 'LLM local'], image: '/projects/localmind.svg', memberId: 'juvenal', memberName: 'Juvenal Sineng' },
  { id: 'safinum-lingua', name: 'Safinum Lingua', description: 'Extension Chrome (Manifest V3) traduisant les services financiers numériques en pidgin, fulfulde et ewondo avec lecture vocale.', repoUrl: 'https://github.com/TesMarcel/extantion-safinum', featured: false, category: 'web', tags: ['Chrome Extension', 'JavaScript', 'Inclusion'], image: '/projects/safinum-lingua.webp', memberId: 'marcel', memberName: 'Tessoh Marcel' },
  { id: 'edumanage', name: 'EduManage', description: 'SaaS de gestion scolaire sécurisé avec NestJS, Prisma, PostgreSQL, Redis, MinIO et authentification JWT + refresh tokens sous Docker.', repoUrl: 'https://github.com/Ange55-star/edumanage-backend', featured: false, category: 'cli', tags: ['NestJS', 'Docker', 'PostgreSQL'], image: '/projects/edumanage.svg', memberId: 'ange', memberName: 'Ange Gabrielle' },
  { id: 'immoconnect', name: 'ImmoConnect', description: 'Application full-stack de gestion immobilière conçue de l’interface au serveur avec Tailwind CSS, Node.js et Express.', repoUrl: 'https://github.com/Aliya-nadi/immoconnect', featured: false, category: 'web', tags: ['Node.js', 'Express', 'Tailwind CSS'], image: '/projects/immoconnect.svg', memberId: 'aliya', memberName: 'Aliyatou Rachid' },
  { id: 'cybertoolkit', name: 'CyberToolKit', description: 'Boîte à outils cybersécurité mobile développée en Kotlin pour l’audit applicatif et la sensibilisation sécurité.', repoUrl: 'https://github.com/Tchinda-BL4Z3/CyberToolKit', featured: false, category: 'other', tags: ['Kotlin', 'Cybersécurité', 'Android'], image: '/projects/cybertoolkit.webp', memberId: 'pierre', memberName: 'Pierre Tchinda' },
  { id: 'kernel-store', name: 'Kernel Store', description: 'Vitrine et catalogue open source des applications et releases de l’écosystème Kernel Forge.', repoUrl: 'https://github.com/KERNEL-FORGE-G/kernel-store', liveUrl: 'https://store.kernelforge.codes/', featured: false, category: 'web', tags: ['TypeScript', 'Store'], image: '/projects/kernel-store.webp' },
  { id: 'dino-project', name: 'Dino Project', description: 'Projet collectif ICT202 : une réinterprétation du jeu Dino de Chrome avec une touche personnelle.', repoUrl: 'https://github.com/KERNEL-FORGE-G/Dino_project', featured: false, category: 'other', tags: ['TypeScript', 'Jeu web'], image: '/projects/dino-project.webp' },
]

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)

export const ECOSYSTEM = [
  { name: 'Le groupe WhatsApp', description: 'Le point d’entrée du collectif : on y demande l’accès aux dépôts, on y pose ses questions, on y suit le quotidien.', href: 'https://chat.whatsapp.com/IFkGMr4Ev2KCFAKw9EmEde', tags: ['accès au code', 'équipe'] },
  { name: 'UniFlow', description: 'La plateforme universitaire offline-first : cours, présences, notes et échanges du campus.', href: 'https://uniflow.kernelforge.codes/', tags: ['éducation', 'PWA'] },
  { name: 'Kernel Forge Academy', description: 'Apprendre en construisant : ateliers, revues de code et partage des pratiques du logiciel libre.', href: '/community', tags: ['apprentissage', 'communauté'] },
]

export function fromOverride(row: ProjectOverride): Project {
  const category = (['web', 'cli', 'library', 'other'] as ProjectCategory[]).includes(row.category as ProjectCategory) ? (row.category as ProjectCategory) : 'other'
  return {
    id: row.id,
    name: row.display_name ?? row.github_repo_url.split('/').pop() ?? 'Projet',
    description: row.description ?? '',
    repoUrl: row.github_repo_url,
    featured: row.featured,
    category,
    tags: row.tags ?? [],
    image: row.image_url,
  }
}
