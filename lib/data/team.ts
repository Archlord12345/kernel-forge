export type Position =
  | 'Direction & CEO'
  | 'Design, Produit & Marketing'
  | 'Développeurs & Produits'
  | 'Sécurité, Cloud & Infrastructure'

export type TeamMember = {
  id: string
  name: string
  role: string
  position: Position
  focus: string
  github: string
  avatarUrl: string | null
  email?: string
}

export const POSITION_ORDER: Position[] = [
  'Direction & CEO',
  'Design, Produit & Marketing',
  'Développeurs & Produits',
  'Sécurité, Cloud & Infrastructure',
]

export const POSITION_BLURB: Record<Position, string> = {
  'Direction & CEO': 'Vision produit, direction technique, architecture et coordination du collectif.',
  'Design, Produit & Marketing': 'Design UI/UX, identité visuelle, marketing digital et expérience utilisateur.',
  'Développeurs & Produits': 'Conception et développement d’applications web, mobiles et full-stack.',
  'Sécurité, Cloud & Infrastructure': 'Cybersécurité applicative, DevSecOps, systèmes distribués et APIs durcies.',
}

export const TEAM: TeamMember[] = [
  { id: 'ravel', name: 'Nghomsi Feukouo Ravel', role: 'Fondateur & CEO · Architecte logiciel', position: 'Direction & CEO', focus: 'Vision produit, architecture full-stack (web, mobile, desktop) & agents IA', github: 'Archlord12345', avatarUrl: 'https://github.com/Archlord12345.png', email: 'ravelnghomsi@kernelforge.codes' },
  { id: 'aliya', name: 'Aliyatou Rachid Oumou Tourab', role: 'UI/UX Designer, Marketing & Full-Stack', position: 'Design, Produit & Marketing', focus: 'Design UI/UX, graphisme, marketing & frontend Flutter', github: 'Aliya-nadi', avatarUrl: '/team/aliya.webp', email: 'oumou.aliyatou@facsciences-uy1.cm' },
  { id: 'judith', name: 'Mandeng Judith Oceanne', role: 'Design, Produit & Développeuse mobile', position: 'Design, Produit & Marketing', focus: 'Design produit, interfaces & applications mobiles', github: 'oceannemj', avatarUrl: '/avatars/cartoon/judith-waving.webp', email: 'judithoceanne12@gmail.com' },
  { id: 'william', name: 'Meli William', role: 'Développeur mobile & backend', position: 'Développeurs & Produits', focus: 'Applications React Native, Java & Dart', github: 'WilliamMeli-27', avatarUrl: 'https://github.com/WilliamMeli-27.png', email: 'meliwilliam27@gmail.com' },
  { id: 'sandra', name: 'Febnchak M. Borelle Sandra', role: 'Développeuse full-stack · Mobile & Web', position: 'Développeurs & Produits', focus: 'Applications mobiles & web, de la maquette au déploiement', github: 'FEBNCHAK', avatarUrl: 'https://github.com/FEBNCHAK.png', email: 'sandraborelle0@gmail.com' },
  { id: 'hassane', name: 'Hassane Youssouf Oumar', role: 'Développeur full-stack · Backend & Réseaux', position: 'Développeurs & Produits', focus: 'APIs NestJS, bases de données, mobile & réseaux', github: 'Hawadja', avatarUrl: '/team/hassane.webp', email: 'hawadja1@gmail.com' },
  { id: 'aristide', name: 'Emctheu Aristide Bienvenu', role: 'Développeur full-stack & mobile · IA & Cloud', position: 'Développeurs & Produits', focus: 'Android Kotlin/Compose, Flutter, Node.js & agents IA', github: 'arispacco', avatarUrl: '/avatars/cartoon/aristide-waving.webp', email: 'paccotiktok37@gmail.com' },
  { id: 'marcel', name: 'Tessoh Marcel', role: 'Développeur web & produits', position: 'Développeurs & Produits', focus: 'JavaScript/TypeScript, extensions Chrome & projets communautaires', github: 'TesMarcel', avatarUrl: 'https://github.com/TesMarcel.png', email: 'tesmarcel48@gmail.com' },
  { id: 'juvenal', name: 'Sineng Kengni Juvenal', role: 'Architecte full-stack · Sécurité & IA', position: 'Sécurité, Cloud & Infrastructure', focus: 'APIs sécurisées, Rust, agents IA (MCP) & cybersécurité', github: 'SKJUV', avatarUrl: 'https://github.com/SKJUV.png', email: 'sinengjuvenal@gmail.com' },
  { id: 'ange', name: 'Mokam Ange Gabrielle', role: 'Développeuse backend · DevSecOps', position: 'Sécurité, Cloud & Infrastructure', focus: 'NestJS, Docker, CI/CD & cybersécurité défensive', github: 'Ange55-star', avatarUrl: '/avatars/cartoon/ange-waving.webp', email: 'ange.mokam@facsciences-uy1.cm' },
  { id: 'pierre', name: 'Tchinda Fogang Pierre Legrand', role: 'Développeur full-stack · Analyste Sécurité', position: 'Sécurité, Cloud & Infrastructure', focus: 'React/TypeScript, Node.js/Django & sécurité applicative (OWASP)', github: 'Tchinda-BL4Z3', avatarUrl: '/team/pierre.webp', email: 'pierre.tchinda@facsciences-uy1.cm' },
  { id: 'charles', name: 'Charles Cyrille Kamga Mukam', role: 'Développeur Backend & Systèmes · Cybersécurité', position: 'Sécurité, Cloud & Infrastructure', focus: 'Python (FastAPI/Flask), Linux/Sockets C, WebRTC & AppSec', github: 'charles-kamga', avatarUrl: '/team/charles.webp', email: 'charleskamgapr@gmail.com' },
]

export function groupByPosition(members: TeamMember[]) {
  return POSITION_ORDER.map((position) => ({ position, members: members.filter((member) => member.position === position) })).filter((group) => group.members.length > 0)
}
