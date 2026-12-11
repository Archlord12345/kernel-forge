export type SpeakerId =
  | 'kerni'
  | 'ravel'
  | 'aliya'
  | 'judith'
  | 'william'
  | 'sandra'
  | 'hassane'
  | 'aristide'
  | 'marcel'
  | 'juvenal'
  | 'ange'
  | 'pierre'
  | 'charles'

export type KerniPose = 'waving' | 'pointing' | 'coding' | 'fixing'

export type SceneMode = 'logo-reveal' | 'intro' | 'member' | 'roundtable' | 'outro'

export type VideoCue = {
  id: string
  startSec: number
  endSec: number
  chapterIndex: number
  scene: SceneMode
  speakerId: SpeakerId
  featuredMemberId?: Exclude<SpeakerId, 'kerni'>
  kerniPose: KerniPose
  text: string
  captionTitle?: string
  highlights?: string[]
}

export type VideoChapter = {
  index: number
  title: string
  subtitle: string
  startSec: number
  endSec: number
  scene: SceneMode
  featuredMemberId?: Exclude<SpeakerId, 'kerni'>
}

export type CastMember = {
  id: SpeakerId
  name: string
  shortName: string
  role: string
  pole: string
  cartoonAvatar: string
  pitch: number
  rate: number
  accent: string
}

export const VIDEO_TOTAL_SECONDS = 1200 // 20:00 exact

export const VIDEO_CAST: Record<SpeakerId, CastMember> = {
  kerni: {
    id: 'kerni',
    name: 'Kerni',
    shortName: 'Kerni',
    role: 'Mascotte & Présentateur officiel',
    pole: 'Kernel Forge Studio',
    cartoonAvatar: '/arch/waving.webp',
    pitch: 1.25,
    rate: 1.04,
    accent: '#FF7A00',
  },
  ravel: {
    id: 'ravel',
    name: 'Nghomsi Feukouo Ravel',
    shortName: 'Ravel',
    role: 'Fondateur & CEO · Architecte logiciel',
    pole: 'Direction & CEO',
    cartoonAvatar: '/avatars/cartoon/ravel.svg',
    pitch: 0.94,
    rate: 1.0,
    accent: '#FF7A00',
  },
  aliya: {
    id: 'aliya',
    name: 'Aliyatou Rachid Oumou Tourab',
    shortName: 'Aliyatou',
    role: 'UI/UX Designer, Marketing & Full-Stack',
    pole: 'Design, Produit & Marketing',
    cartoonAvatar: '/avatars/cartoon/aliya.svg',
    pitch: 1.18,
    rate: 1.0,
    accent: '#FF8A3D',
  },
  judith: {
    id: 'judith',
    name: 'Mandeng Judith Oceanne',
    shortName: 'Oceanne',
    role: 'Design, Produit & Développeuse mobile',
    pole: 'Design, Produit & Marketing',
    cartoonAvatar: '/avatars/cartoon/judith.svg',
    pitch: 1.22,
    rate: 1.0,
    accent: '#FF8A3D',
  },
  william: {
    id: 'william',
    name: 'Meli William',
    shortName: 'William',
    role: 'Développeur mobile & backend',
    pole: 'Développeurs & Produits',
    cartoonAvatar: '/avatars/cartoon/william.svg',
    pitch: 0.92,
    rate: 1.0,
    accent: '#4ADE80',
  },
  sandra: {
    id: 'sandra',
    name: 'Febnchak M. Borelle Sandra',
    shortName: 'Sandra',
    role: 'Développeuse full-stack · Mobile & Web',
    pole: 'Développeurs & Produits',
    cartoonAvatar: '/avatars/cartoon/sandra.svg',
    pitch: 1.15,
    rate: 1.0,
    accent: '#4ADE80',
  },
  hassane: {
    id: 'hassane',
    name: 'Hassane Youssouf Oumar',
    shortName: 'Hassane',
    role: 'Développeur full-stack · Backend & Réseaux',
    pole: 'Développeurs & Produits',
    cartoonAvatar: '/avatars/cartoon/hassane.svg',
    pitch: 0.9,
    rate: 0.98,
    accent: '#4ADE80',
  },
  aristide: {
    id: 'aristide',
    name: 'Emctheu Aristide Bienvenu',
    shortName: 'Aristide',
    role: 'Développeur full-stack & mobile · IA & Cloud',
    pole: 'Développeurs & Produits',
    cartoonAvatar: '/avatars/cartoon/aristide.svg',
    pitch: 0.98,
    rate: 1.02,
    accent: '#4ADE80',
  },
  marcel: {
    id: 'marcel',
    name: 'Tessoh Marcel',
    shortName: 'Marcel',
    role: 'Développeur web & produits',
    pole: 'Développeurs & Produits',
    cartoonAvatar: '/avatars/cartoon/marcel.svg',
    pitch: 0.88,
    rate: 0.99,
    accent: '#4ADE80',
  },
  juvenal: {
    id: 'juvenal',
    name: 'Sineng Kengni Juvenal',
    shortName: 'Juvenal',
    role: 'Architecte full-stack · Sécurité & IA',
    pole: 'Sécurité, Cloud & Infrastructure',
    cartoonAvatar: '/avatars/cartoon/juvenal.svg',
    pitch: 0.93,
    rate: 1.0,
    accent: '#38BDF8',
  },
  ange: {
    id: 'ange',
    name: 'Mokam Ange Gabrielle',
    shortName: 'Ange Gabrielle',
    role: 'Développeuse backend · DevSecOps',
    pole: 'Sécurité, Cloud & Infrastructure',
    cartoonAvatar: '/avatars/cartoon/ange.svg',
    pitch: 1.16,
    rate: 1.0,
    accent: '#A855F7',
  },
  pierre: {
    id: 'pierre',
    name: 'Tchinda Fogang Pierre Legrand',
    shortName: 'Pierre',
    role: 'Développeur full-stack · Analyste Sécurité',
    pole: 'Sécurité, Cloud & Infrastructure',
    cartoonAvatar: '/avatars/cartoon/pierre.svg',
    pitch: 0.95,
    rate: 1.0,
    accent: '#38BDF8',
  },
  charles: {
    id: 'charles',
    name: 'Charles Cyrille Kamga Mukam',
    shortName: 'Charles',
    role: 'Développeur Backend & Systèmes · Cybersécurité',
    pole: 'Sécurité, Cloud & Infrastructure',
    cartoonAvatar: '/avatars/cartoon/charles.svg',
    pitch: 0.89,
    rate: 0.98,
    accent: '#22C55E',
  },
}

export const VIDEO_CHAPTERS: VideoChapter[] = [
  { index: 0, title: 'Logo Reveal & Bienvenue avec Kerni', subtitle: 'Générique d’ouverture, manifeste & culture open source', startSec: 0, endSec: 90, scene: 'logo-reveal' },
  { index: 1, title: 'Ravel Nghomsi', subtitle: 'Direction & CEO · Fondateur', startSec: 90, endSec: 180, scene: 'member', featuredMemberId: 'ravel' },
  { index: 2, title: 'Aliyatou Rachid', subtitle: 'Design, Produit & Marketing', startSec: 180, endSec: 255, scene: 'member', featuredMemberId: 'aliya' },
  { index: 3, title: 'Mandeng Judith Oceanne', subtitle: 'Design, Produit & Mobile', startSec: 255, endSec: 320, scene: 'member', featuredMemberId: 'judith' },
  { index: 4, title: 'Meli William', subtitle: 'Développeurs & Produits · React Native', startSec: 320, endSec: 390, scene: 'member', featuredMemberId: 'william' },
  { index: 5, title: 'Febnchak Sandra', subtitle: 'Développeurs & Produits · Full-Stack', startSec: 390, endSec: 460, scene: 'member', featuredMemberId: 'sandra' },
  { index: 6, title: 'Hassane Youssouf Oumar', subtitle: 'Développeurs & Produits · Backend & Réseaux', startSec: 460, endSec: 535, scene: 'member', featuredMemberId: 'hassane' },
  { index: 7, title: 'Emctheu Aristide Bienvenu', subtitle: 'Développeurs & Produits · Android & IA', startSec: 535, endSec: 615, scene: 'member', featuredMemberId: 'aristide' },
  { index: 8, title: 'Tessoh Marcel', subtitle: 'Développeurs & Produits · Extensions & Web', startSec: 615, endSec: 685, scene: 'member', featuredMemberId: 'marcel' },
  { index: 9, title: 'Sineng Kengni Juvenal', subtitle: 'Sécurité, Cloud & Infrastructure · Rust & MCP', startSec: 685, endSec: 765, scene: 'member', featuredMemberId: 'juvenal' },
  { index: 10, title: 'Mokam Ange Gabrielle', subtitle: 'Sécurité, Cloud & Infrastructure · DevSecOps', startSec: 765, endSec: 840, scene: 'member', featuredMemberId: 'ange' },
  { index: 11, title: 'Tchinda Fogang Pierre Legrand', subtitle: 'Sécurité, Cloud & Infrastructure · AppSec', startSec: 840, endSec: 915, scene: 'member', featuredMemberId: 'pierre' },
  { index: 12, title: 'Charles Cyrille Kamga Mukam', subtitle: 'Sécurité, Cloud & Infrastructure · Systèmes Linux', startSec: 915, endSec: 990, scene: 'member', featuredMemberId: 'charles' },
  { index: 13, title: 'Table ronde finale — Toute la team échange', subtitle: 'Débat collectif sur Kernel Forge, UniFlow & l’avenir', startSec: 990, endSec: 1155, scene: 'roundtable' },
  { index: 14, title: 'Conclusion & Rejoindre la Forge', subtitle: 'Générique final & liens communautaires', startSec: 1155, endSec: 1200, scene: 'outro' },
]

export const VIDEO_CUES: VideoCue[] = [
  // CH 0 — Logo Reveal (0:00 -> 0:12) + Intro par Kerni (0:12 -> 1:30)
  {
    id: 'c0-0', startSec: 0, endSec: 12, chapterIndex: 0, scene: 'logo-reveal', speakerId: 'kerni', kerniPose: 'waving',
    captionTitle: 'KERNEL FORGE',
    text: 'Kernel Forge présente… Code. Forge. Impact. Le collectif étudiant open source de l’Université de Yaoundé I.',
    highlights: ['CODE.', 'FORGE.', 'IMPACT.'],
  },
  {
    id: 'c0-1', startSec: 12, endSec: 28, chapterIndex: 0, scene: 'intro', speakerId: 'kerni', kerniPose: 'waving',
    captionTitle: 'Salut ! Moi c’est Kerni',
    text: 'Salut tout le monde ! Je suis Kerni, la mascotte robot de Kernel Forge. Aujourd’hui, pendant vingt minutes, je vous ouvre grand les portes de notre atelier numérique à l’Université de Yaoundé I !',
    highlights: ['Code. Forge. Impact.', 'Université de Yaoundé I', '12 membres · 4 pôles'],
  },
  {
    id: 'c0-2', startSec: 28, endSec: 50, chapterIndex: 0, scene: 'intro', speakerId: 'kerni', kerniPose: 'pointing',
    captionTitle: 'Notre devise : Code. Forge. Impact.',
    text: 'Ici, on ne se contente pas d’écrire du code pour des exposés. On forge de vrais logiciels utiles, documentés et pensés pour le terrain : gestion universitaire offline-first, écologie citoyenne, cybersécurité, outils Rust et agents IA.',
    highlights: ['18 projets livrés', 'Open source', 'Offline-first'],
  },
  {
    id: 'c0-3', startSec: 50, endSec: 72, chapterIndex: 0, scene: 'intro', speakerId: 'kerni', kerniPose: 'coding',
    captionTitle: 'Quatre pôles complémentaires',
    text: 'Notre collectif fonctionne comme un vrai studio d’ingénierie : un pôle Direction & CEO, un pôle Design, Produit & Marketing, un pôle Développeurs & Produits, et un pôle Sécurité, Cloud & Infrastructure.',
    highlights: ['Direction & CEO', 'Design & Marketing', 'Développeurs', 'Sécurité & Cloud'],
  },
  {
    id: 'c0-4', startSec: 72, endSec: 90, chapterIndex: 0, scene: 'intro', speakerId: 'kerni', kerniPose: 'waving',
    captionTitle: 'Place à l’équipage !',
    text: 'J’ai invité chacun des douze membres en version cartoon pour se présenter personnellement, puis nous terminerons tous ensemble autour d’une grande table ronde. On commence tout de suite avec notre fondateur !',
    highlights: ['12 portraits cartoon', 'Table ronde finale'],
  },

  // CH 1 — Ravel (1:30 -> 3:00)
  {
    id: 'c1-1', startSec: 90, endSec: 112, chapterIndex: 1, scene: 'member', speakerId: 'kerni', featuredMemberId: 'ravel', kerniPose: 'pointing',
    text: 'Voici Nghomsi Feukouo Ravel, notre Fondateur, CEO et Architecte logiciel ! C’est lui qui a allumé la première étincelle de Kernel Forge à l’UY1.',
    highlights: ['Direction & CEO', 'Fondateur'],
  },
  {
    id: 'c1-2', startSec: 112, endSec: 146, chapterIndex: 1, scene: 'member', speakerId: 'ravel', featuredMemberId: 'ravel', kerniPose: 'waving',
    text: 'Salut à tous, merci Kerni ! Je suis Ravel, étudiant en Licence 3 Informatique à l’Université de Yaoundé I. J’ai fondé Kernel Forge avec une idée simple : transformer les problèmes réels autour de nous en logiciels propres, durables et ouverts.',
    highlights: ['Licence 3 UY1', 'Architecture full-stack', '100+ dépôts GitHub'],
  },
  {
    id: 'c1-3', startSec: 146, endSec: 180, chapterIndex: 1, scene: 'member', speakerId: 'ravel', featuredMemberId: 'ravel', kerniPose: 'coding',
    text: 'Je coordonne l’architecture d’UniFlow sur le web, le mobile et le desktop, je développe des plateformes citoyennes comme Éco-Responsable, et j’explore les agents IA avec n8n et la 3D interactive. Mon rôle : garder le cap produit et aider chaque membre à briller.',
    highlights: ['UniFlow Desktop', 'Éco-Responsable', 'Agents IA · n8n', 'Kernel Forge Store'],
  },

  // CH 2 — Aliyatou (3:00 -> 4:15)
  {
    id: 'c2-1', startSec: 180, endSec: 200, chapterIndex: 2, scene: 'member', speakerId: 'kerni', featuredMemberId: 'aliya', kerniPose: 'pointing',
    text: 'Direction le pôle Design, Produit & Marketing ! Voici Aliyatou Rachid Oumou Tourab, qui marie œil artistique et rigueur full-stack.',
    highlights: ['Design, Produit & Marketing', 'UI/UX'],
  },
  {
    id: 'c2-2', startSec: 200, endSec: 230, chapterIndex: 2, scene: 'member', speakerId: 'aliya', featuredMemberId: 'aliya', kerniPose: 'waving',
    text: 'Bonjour la communauté ! Je suis Aliyatou, étudiante en Licence 3 Génie Logiciel à l’UY1. Je conçois des interfaces claires, du prototypage UI/UX jusqu’au code, tout en apportant ma touche en graphisme et marketing produit.',
    highlights: ['Licence 3 Génie Logiciel', 'UI/UX & Graphic Design', 'Flutter'],
  },
  {
    id: 'c2-3', startSec: 230, endSec: 255, chapterIndex: 2, scene: 'member', speakerId: 'aliya', featuredMemberId: 'aliya', kerniPose: 'coding',
    text: 'Sur UniFlow, j’ai développé le frontend web et desktop en Flutter pour les quatre profils universitaires. En parallèle, j’ai conçu ImmoConnect en Node.js et Express, ainsi que le design UI/UX de ChantierConnect.',
    highlights: ['UniFlow Frontend', 'ImmoConnect', 'ChantierConnect'],
  },

  // CH 3 — Judith Oceanne (4:15 -> 5:20)
  {
    id: 'c3-1', startSec: 255, endSec: 274, chapterIndex: 3, scene: 'member', speakerId: 'kerni', featuredMemberId: 'judith', kerniPose: 'pointing',
    text: 'Toujours dans le pôle Design, Produit & Marketing aux côtés d’Aliyatou, accueillons Mandeng Judith Oceanne !',
    highlights: ['Design, Produit & Marketing', 'Prototypage'],
  },
  {
    id: 'c3-2', startSec: 274, endSec: 300, chapterIndex: 3, scene: 'member', speakerId: 'judith', featuredMemberId: 'judith', kerniPose: 'waving',
    text: 'Coucou tout le monde ! Moi c’est Oceanne. Je m’occupe du design produit, des interfaces utilisateur et du prototypage d’applications mobiles et web en JavaScript, TypeScript et React.',
    highlights: ['Design Produit', 'JavaScript / TypeScript', 'React & Firebase'],
  },
  {
    id: 'c3-3', startSec: 300, endSec: 320, chapterIndex: 3, scene: 'member', speakerId: 'judith', featuredMemberId: 'judith', kerniPose: 'coding',
    text: 'J’aime rendre les outils du quotidien intuitifs et agréables : de FOODIGO pour la restauration jusqu’à mes applications de listes intelligentes et de gestion en Java. L’expérience utilisateur passe avant tout !',
    highlights: ['FOODIGO', 'GestionEmployer', 'MySmartList'],
  },

  // CH 4 — William (5:20 -> 6:30)
  {
    id: 'c4-1', startSec: 320, endSec: 340, chapterIndex: 4, scene: 'member', speakerId: 'kerni', featuredMemberId: 'william', kerniPose: 'pointing',
    text: 'Entrons maintenant dans le pôle Développeurs & Produits ! Premier à passer au micro : Meli William, notre spécialiste mobile et logique applicative.',
    highlights: ['Développeurs & Produits', 'Mobile'],
  },
  {
    id: 'c4-2', startSec: 340, endSec: 368, chapterIndex: 4, scene: 'member', speakerId: 'william', featuredMemberId: 'william', kerniPose: 'waving',
    text: 'Salut l’équipe ! Je suis Meli William, étudiant en informatique à l’UY1. J’adore construire des applications mobiles concrètes qui exploitent vraiment le matériel du téléphone, en React Native, TypeScript, Java et Dart.',
    highlights: ['React Native', 'TypeScript', 'Java & Dart'],
  },
  {
    id: 'c4-3', startSec: 368, endSec: 390, chapterIndex: 4, scene: 'member', speakerId: 'william', featuredMemberId: 'william', kerniPose: 'coding',
    text: 'Parmi mes projets, il y a WifiScanner pour diagnostiquer les réseaux, Télécommande-Laser pour piloter des téléviseurs depuis un smartphone, et mes travaux sur les systèmes de déverrouillage sécurisés.',
    highlights: ['WifiScanner', 'Télécommande-Laser', 'Deverouillage'],
  },

  // CH 5 — Sandra (6:30 -> 7:40)
  {
    id: 'c5-1', startSec: 390, endSec: 410, chapterIndex: 5, scene: 'member', speakerId: 'kerni', featuredMemberId: 'sandra', kerniPose: 'pointing',
    text: 'Voici Febnchak Sandra, une développeuse full-stack ultra polyvalente qui passe du web au mobile avec une énergie incroyable !',
    highlights: ['Développeurs & Produits', 'Full-Stack'],
  },
  {
    id: 'c5-2', startSec: 410, endSec: 438, chapterIndex: 5, scene: 'member', speakerId: 'sandra', featuredMemberId: 'sandra', kerniPose: 'waving',
    text: 'Salut à tous ! Je suis Sandra, étudiante en Génie Logiciel et ICT4D. Je travaille sur des applications mobiles et web de bout en bout : HTML, CSS, JavaScript, React, React Native, Flutter et Supabase.',
    highlights: ['React & React Native', 'Flutter', 'Supabase & Oracle'],
  },
  {
    id: 'c5-3', startSec: 438, endSec: 460, chapterIndex: 5, scene: 'member', speakerId: 'sandra', featuredMemberId: 'sandra', kerniPose: 'coding',
    text: 'J’ai beaucoup appris en autodidacte en menant des projets personnels de la maquette jusqu’au déploiement. Chez Kernel Forge, j’apporte cette polyvalence et l’envie de livrer des interfaces responsives sur chaque écran.',
    highlights: ['Déploiement web', 'Interfaces responsives', 'Autodidacte'],
  },

  // CH 6 — Hassane (7:40 -> 8:55)
  {
    id: 'c6-1', startSec: 460, endSec: 480, chapterIndex: 6, scene: 'member', speakerId: 'kerni', featuredMemberId: 'hassane', kerniPose: 'pointing',
    text: 'Maintenant place à Hassane Youssouf Oumar, notre pont entre le développement full-stack et les réseaux informatiques !',
    highlights: ['Développeurs & Produits', 'Backend & Réseaux'],
  },
  {
    id: 'c6-2', startSec: 480, endSec: 510, chapterIndex: 6, scene: 'member', speakerId: 'hassane', featuredMemberId: 'hassane', kerniPose: 'waving',
    text: 'Bonjour ! Je suis Hassane, étudiant en Licence 3 Réseaux à l’Université de Yaoundé I et développeur full-stack. Je maîtrise Node.js, NestJS, PostgreSQL, MongoDB, ainsi que Flutter et React Native pour le mobile.',
    highlights: ['Licence 3 Réseaux UY1', 'NestJS & Node.js', 'PostgreSQL / MongoDB'],
  },
  {
    id: 'c6-3', startSec: 510, endSec: 535, chapterIndex: 6, scene: 'member', speakerId: 'hassane', featuredMemberId: 'hassane', kerniPose: 'coding',
    text: 'Sur UniFlow, je suis intervenu sur le backend NestJS et la base de données Prisma pour gérer salles et emplois du temps. J’ai aussi bâti Elite-Prepa pour aider les étudiants à préparer les concours d’entrée.',
    highlights: ['UniFlow Backend', 'Elite-Prepa', 'Cisco Packet Tracer'],
  },

  // CH 7 — Aristide (8:55 -> 10:15)
  {
    id: 'c7-1', startSec: 535, endSec: 556, chapterIndex: 7, scene: 'member', speakerId: 'kerni', featuredMemberId: 'aristide', kerniPose: 'pointing',
    text: 'Accueillons Emctheu Aristide Bienvenu, l’homme aux 47 dépôts GitHub et habitué des hackathons internationaux !',
    highlights: ['Développeurs & Produits', 'Android & IA'],
  },
  {
    id: 'c7-2', startSec: 556, endSec: 588, chapterIndex: 7, scene: 'member', speakerId: 'aristide', featuredMemberId: 'aristide', kerniPose: 'waving',
    text: 'Salut la Forge ! Moi c’est Aristide, développeur full-stack et mobile passionné par l’IA et le cloud. J’adore repousser les limites d’Android en Kotlin et Jetpack Compose, tout en construisant des plateformes web et Flutter scalables.',
    highlights: ['Kotlin / Jetpack Compose', 'Flutter & Node.js', '47 dépôts publics'],
  },
  {
    id: 'c7-3', startSec: 588, endSec: 615, chapterIndex: 7, scene: 'member', speakerId: 'aristide', featuredMemberId: 'aristide', kerniPose: 'coding',
    text: 'Récemment, j’ai développé BioArena & Éloquence Studio avec un serveur LAN Ktor sans cloud, et NexusPay AI pour le PayPal AI Hackathon 2026. Mon moteur : innover vite et partager avec la communauté.',
    highlights: ['BioArena (Presage 2026)', 'NexusPay AI (PayPal 2026)', 'RH_Manager'],
  },

  // CH 8 — Tessoh Marcel (10:15 -> 11:25)
  {
    id: 'c8-1', startSec: 615, endSec: 635, chapterIndex: 8, scene: 'member', speakerId: 'kerni', featuredMemberId: 'marcel', kerniPose: 'pointing',
    text: 'Pour clore le pôle Développeurs & Produits, voici Tessoh Marcel, créateur d’outils web à fort impact local !',
    highlights: ['Développeurs & Produits', 'Inclusion numérique'],
  },
  {
    id: 'c8-2', startSec: 635, endSec: 662, chapterIndex: 8, scene: 'member', speakerId: 'marcel', featuredMemberId: 'marcel', kerniPose: 'waving',
    text: 'Bonjour à tous ! Je suis Tessoh Marcel. Je développe en JavaScript, TypeScript et Java, avec un vrai coup de cœur pour les extensions de navigateur et les projets qui rapprochent la technologie des citoyens.',
    highlights: ['JavaScript / TypeScript', 'Extensions Chrome MV3', 'Java'],
  },
  {
    id: 'c8-3', startSec: 662, endSec: 685, chapterIndex: 8, scene: 'member', speakerId: 'marcel', featuredMemberId: 'marcel', kerniPose: 'coding',
    text: 'Pour le SAFINUM Innovate Challenge 2026, j’ai conçu Safinum Lingua, une extension Chrome qui traduit les services financiers en pidgin, fulfulde et ewondo avec lecture vocale. Je contribue aussi à la présentation d’UniFlow !',
    highlights: ['Safinum Lingua', 'UniFlow Présentation', 'cybercommunity'],
  },

  // CH 9 — Juvenal (11:25 -> 12:45)
  {
    id: 'c9-1', startSec: 685, endSec: 706, chapterIndex: 9, scene: 'member', speakerId: 'kerni', featuredMemberId: 'juvenal', kerniPose: 'fixing',
    text: 'Bascule vers le pôle Sécurité, Cloud & Infrastructure ! On démarre fort avec Sineng Kengni Juvenal, notre architecte Rust, IA et cybersécurité.',
    highlights: ['Sécurité, Cloud & Infra', 'Zero-Trust'],
  },
  {
    id: 'c9-2', startSec: 706, endSec: 738, chapterIndex: 9, scene: 'member', speakerId: 'juvenal', featuredMemberId: 'juvenal', kerniPose: 'waving',
    text: 'Salut ! Pour moi, la sécurité n’est pas une couche qu’on ajoute à la fin : c’est l’architecture elle-même. Je construis des systèmes résilients en Rust, TypeScript, Next.js et Python, certifié Google Cloud Cybersecurity et membre core team AWS Cloud Club.',
    highlights: ['Google Cloud Cybersecurity', 'AWS Cloud Club', 'Rust & Next.js'],
  },
  {
    id: 'c9-3', startSec: 738, endSec: 765, chapterIndex: 9, scene: 'member', speakerId: 'juvenal', featuredMemberId: 'juvenal', kerniPose: 'coding',
    text: 'J’ai publié Skipper 360 sur crates.io pour superviser les processus Linux de façon sécurisée, api-quick pour tester nos APIs, et LocalMind pour orchestrer des agents IA locaux via le protocole MCP.',
    highlights: ['Skipper 360 (Rust)', 'api-quick', 'LocalMind (MCP)'],
  },

  // CH 10 — Ange Gabrielle (12:45 -> 14:00)
  {
    id: 'c10-1', startSec: 765, endSec: 785, chapterIndex: 10, scene: 'member', speakerId: 'kerni', featuredMemberId: 'ange', kerniPose: 'fixing',
    text: 'À sa droite dans le pôle Sécurité, voici Mokam Ange Gabrielle, notre gardienne DevSecOps et Blue Team !',
    highlights: ['Sécurité, Cloud & Infra', 'DevSecOps'],
  },
  {
    id: 'c10-2', startSec: 785, endSec: 814, chapterIndex: 10, scene: 'member', speakerId: 'ange', featuredMemberId: 'ange', kerniPose: 'waving',
    text: 'Hello ! Je suis Ange Gabrielle, étudiante en Licence 2 Informatique à l’UY1. Ma devise : sécuriser le code avant qu’il ne parte en production. Je construis des backends NestJS, je les conteneurise avec Docker et j’automatise tout en CI/CD.',
    highlights: ['NestJS & Prisma', 'Docker & GitHub Actions', 'Blue Team'],
  },
  {
    id: 'c10-3', startSec: 814, endSec: 840, chapterIndex: 10, scene: 'member', speakerId: 'ange', featuredMemberId: 'ange', kerniPose: 'coding',
    text: 'Sur UniFlow, j’ai mis en place l’authentification JWT avec refresh tokens, le RBAC, le pipeline CI/CD et le moteur de synchronisation offline. Je développe aussi EduManage, un SaaS scolaire complet avec Redis et MinIO.',
    highlights: ['UniFlow JWT/RBAC', 'EduManage', 'Oracle & Kali Linux'],
  },

  // CH 11 — Pierre Tchinda (14:00 -> 15:15)
  {
    id: 'c11-1', startSec: 840, endSec: 860, chapterIndex: 11, scene: 'member', speakerId: 'kerni', featuredMemberId: 'pierre', kerniPose: 'fixing',
    text: 'Voici Tchinda Fogang Pierre Legrand, développeur web full-stack et analyste sécurité applicative !',
    highlights: ['Sécurité, Cloud & Infra', 'OWASP Top 10'],
  },
  {
    id: 'c11-2', startSec: 860, endSec: 889, chapterIndex: 11, scene: 'member', speakerId: 'pierre', featuredMemberId: 'pierre', kerniPose: 'waving',
    text: 'Salut tout le monde ! Je suis Pierre Tchinda, étudiant en Licence 2 Informatique à l’UY1. Je fusionne développement web moderne en React, TypeScript, Node.js et Django avec l’audit de sécurité applicative et l’OWASP Top 10.',
    highlights: ['React & TypeScript', 'Node.js / Django', '4 certifications Coursera'],
  },
  {
    id: 'c11-3', startSec: 889, endSec: 915, chapterIndex: 11, scene: 'member', speakerId: 'pierre', featuredMemberId: 'pierre', kerniPose: 'coding',
    text: 'J’ai validé quatre certifications Coursera chez Meta, Google, Amazon et Microsoft, lancé mon portfolio bilingue avec blog REST et assistant IA, et créé CyberToolKit en Kotlin pour outiller l’analyse sécurité sur mobile.',
    highlights: ['CyberToolKit', 'tchinda-fogang.me', 'Meta · Google · AWS · MS'],
  },

  // CH 12 — Charles Kamga (15:15 -> 16:30)
  {
    id: 'c12-1', startSec: 915, endSec: 935, chapterIndex: 12, scene: 'member', speakerId: 'kerni', featuredMemberId: 'charles', kerniPose: 'fixing',
    text: 'Et pour compléter notre pôle Sécurité & Systèmes, voici Charles Cyrille Kamga Mukam, maître d’Arch Linux et des sockets bas niveau !',
    highlights: ['Sécurité, Cloud & Infra', 'Systèmes Linux'],
  },
  {
    id: 'c12-2', startSec: 935, endSec: 964, chapterIndex: 12, scene: 'member', speakerId: 'charles', featuredMemberId: 'charles', kerniPose: 'waving',
    text: 'Bonjour à tous ! Je suis Charles Kamga, développeur backend et systèmes basé à Yaoundé, certifié IBM Cybersecurity Analyst. Je travaille au quotidien sous Arch Linux et Hyprland, en Python FastAPI/Flask, en C sur les sockets POSIX et en WebRTC.',
    highlights: ['IBM Cybersecurity Analyst', 'Arch Linux / POSIX', 'Python & C'],
  },
  {
    id: 'c12-3', startSec: 964, endSec: 990, chapterIndex: 12, scene: 'member', speakerId: 'charles', featuredMemberId: 'charles', kerniPose: 'coding',
    text: 'J’ai créé DarwinxShare Pro pour transférer des fichiers en Wi-Fi sans cloud entre Linux et iOS, MeetLocal en WebRTC et Faceless Pipeline en CLI. Je suis aussi contributeur Python Cameroun et bénévole GDG Yaoundé !',
    highlights: ['DarwinxShare Pro', 'MeetLocal (WebRTC)', 'Faceless Pipeline'],
  },

  // CH 13 — Table ronde finale (16:30 -> 19:15)
  {
    id: 'c13-1', startSec: 990, endSec: 1008, chapterIndex: 13, scene: 'roundtable', speakerId: 'kerni', kerniPose: 'waving',
    captionTitle: 'Table ronde — Tous ensemble !',
    text: 'Merci à tous les douze ! Maintenant, installez-vous autour de la table de la Forge. Première question pour lancer notre échange : qu’est-ce qui rend Kernel Forge différent d’un simple club étudiant ?',
  },
  {
    id: 'c13-2', startSec: 1008, endSec: 1026, chapterIndex: 13, scene: 'roundtable', speakerId: 'ravel', kerniPose: 'pointing',
    text: 'C’est notre exigence de livraison ! Quand on démarre un projet comme UniFlow, on va jusqu’au bout : architecture claire, mode offline pour les réalités du campus, tests, déploiement et vraie documentation.',
  },
  {
    id: 'c13-3', startSec: 1026, endSec: 1042, chapterIndex: 13, scene: 'roundtable', speakerId: 'aliya', kerniPose: 'waving',
    text: 'Exactement ! Et on collabore vraiment entre pôles : le design ne reste pas dans un coin, on construit les maquettes directement avec les développeurs et les retours des étudiants.',
  },
  {
    id: 'c13-4', startSec: 1042, endSec: 1057, chapterIndex: 13, scene: 'roundtable', speakerId: 'judith', kerniPose: 'waving',
    text: 'Oui, c’est ce qui rend nos applications agréables à utiliser dès le premier jour. On pense simplicité et utilité avant la complexité.',
  },
  {
    id: 'c13-5', startSec: 1057, endSec: 1072, chapterIndex: 13, scene: 'roundtable', speakerId: 'hassane', kerniPose: 'coding',
    text: 'Côté backend et réseaux, travailler ensemble sur UniFlow nous a appris la rigueur en équipe : Git, revues de code, Prisma, NestJS… on progresse dix fois plus vite à plusieurs.',
  },
  {
    id: 'c13-6', startSec: 1072, endSec: 1087, chapterIndex: 13, scene: 'roundtable', speakerId: 'ange', kerniPose: 'fixing',
    text: 'Et la sécurité suit dès le premier commit ! Avec Docker, les pipelines CI/CD et le RBAC, chacun apprend à produire du code propre et sécurisé pour la vraie production.',
  },
  {
    id: 'c13-7', startSec: 1087, endSec: 1102, chapterIndex: 13, scene: 'roundtable', speakerId: 'juvenal', kerniPose: 'coding',
    text: 'On s’inspire aussi mutuellement sur les technologies de pointe : Rust, agents IA avec MCP, cloud… on montre qu’à Yaoundé on peut bâtir des outils au niveau international.',
  },
  {
    id: 'c13-8', startSec: 1102, endSec: 1117, chapterIndex: 13, scene: 'roundtable', speakerId: 'aristide', kerniPose: 'waving',
    text: 'Complètement ! L’énergie du collectif nous pousse à participer aux grands hackathons mondiaux et à ramener cette expérience directement dans nos projets locaux.',
  },
  {
    id: 'c13-9', startSec: 1117, endSec: 1131, chapterIndex: 13, scene: 'roundtable', speakerId: 'marcel', kerniPose: 'pointing',
    text: 'Et nos logiciels parlent aussi nos réalités : accessibilité, langues nationales, hors-ligne… la tech a du sens quand elle inclut tout le monde.',
  },
  {
    id: 'c13-10', startSec: 1131, endSec: 1143, chapterIndex: 13, scene: 'roundtable', speakerId: 'sandra', kerniPose: 'waving',
    text: 'Même si on débute ou qu’on est autodidacte, ici on est accueilli, relu avec bienveillance et on ressort avec de vrais projets en portfolio.',
  },
  {
    id: 'c13-11', startSec: 1143, endSec: 1155, chapterIndex: 13, scene: 'roundtable', speakerId: 'charles', kerniPose: 'waving',
    text: 'Que vous soyez passionné par Linux, le mobile avec William, l’AppSec avec Pierre ou le design : votre place est à la Forge !',
  },

  // CH 14 — Outro & Générique (19:15 -> 20:00)
  {
    id: 'c14-1', startSec: 1155, endSec: 1178, chapterIndex: 14, scene: 'outro', speakerId: 'kerni', kerniPose: 'waving',
    captionTitle: 'Rejoignez Kernel Forge !',
    text: 'Voilà, vous connaissez maintenant toute la famille Kernel Forge ! Douze passionnés, quatre pôles, dix-huit projets et une seule énergie : apprendre en construisant ensemble.',
    highlights: ['12 membres', '4 pôles', '18 projets'],
  },
  {
    id: 'c14-2', startSec: 1178, endSec: 1200, chapterIndex: 14, scene: 'outro', speakerId: 'kerni', kerniPose: 'pointing',
    captionTitle: 'Code. Forge. Impact.',
    text: 'Envie de contribuer, de nous confier un projet ou simplement de dire bonjour ? Cliquez sur notre groupe WhatsApp, notre Discord ou explorez nos profils CV juste en dessous. À très vite dans la Forge !',
    highlights: ['WhatsApp', 'Discord', 'kernelforge.codes'],
  },
]

export function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.min(VIDEO_TOTAL_SECONDS, Math.floor(seconds)))
  const m = Math.floor(clamped / 60)
  const s = clamped % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function getActiveCue(timeSec: number): VideoCue {
  const found = VIDEO_CUES.find((cue) => timeSec >= cue.startSec && timeSec < cue.endSec)
  return found ?? VIDEO_CUES[VIDEO_CUES.length - 1]
}
