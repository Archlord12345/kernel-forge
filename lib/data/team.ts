export type Position = 'Lead & Architecture' | 'Frontend' | 'Mobile' | 'Backend & Data'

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

export const POSITION_ORDER: Position[] = ['Lead & Architecture', 'Frontend', 'Mobile', 'Backend & Data']

export const POSITION_BLURB: Record<Position, string> = {
  'Lead & Architecture': 'Cadrage, architecture et coordination des projets.',
  Frontend: 'Interfaces web et desktop, du prototype à la production.',
  Mobile: 'Applications Android et iOS, offline-first.',
  'Backend & Data': 'APIs, bases de données, microservices et infrastructure.',
}

export const TEAM: TeamMember[] = [
  { id: 'ravel', name: 'Nghomsi Feukouo Ravel', role: 'Fondateur · Chef de projet & architecte', position: 'Lead & Architecture', focus: 'Architecture full-stack (web, mobile, desktop), agents IA & open source', github: 'Archlord12345', avatarUrl: 'https://github.com/Archlord12345.png', email: 'ravelnghomsi@kernelforge.codes' },
  { id: 'aliya', name: 'Aliyatou Rachid Oumou Tourab', role: 'Développeuse full-stack & UI/UX designer', position: 'Frontend', focus: 'Frontend web & desktop Flutter, design UI/UX', github: 'Aliya-nadi', avatarUrl: '/team/aliya.webp', email: 'oumou.aliyatou@facsciences-uy1.cm' },
  { id: 'judith', name: 'Mandeng Judith Oceanne', role: 'Développeuse mobile', position: 'Mobile', focus: 'Applications mobiles & interfaces JavaScript', github: 'oceannemj', avatarUrl: null, email: 'judithoceanne12@gmail.com' },
  { id: 'william', name: 'Meli William', role: 'Développeur backend & mobile', position: 'Backend & Data', focus: 'Applications React Native, Java & Dart', github: 'WilliamMeli-27', avatarUrl: 'https://github.com/WilliamMeli-27.png', email: 'meliwilliam27@gmail.com' },
  { id: 'sandra', name: 'Febnchak M. Borelle Sandra', role: 'Développeuse full-stack', position: 'Mobile', focus: 'Applications mobiles & web, de la maquette au déploiement', github: 'FEBNCHAK', avatarUrl: 'https://github.com/FEBNCHAK.png', email: 'sandraborelle0@gmail.com' },
  { id: 'hassane', name: 'Hassane Youssouf Oumar', role: 'Développeur full-stack', position: 'Backend & Data', focus: 'APIs NestJS, bases de données & réseaux', github: 'Hawadja', avatarUrl: '/team/hassane.webp', email: 'hawadja1@gmail.com' },
  { id: 'ange', name: 'Mokam Ange Gabrielle', role: 'Développeuse backend · DevSecOps', position: 'Backend & Data', focus: 'NestJS, Docker, CI/CD & sécurité', github: 'Ange55-star', avatarUrl: null, email: 'ange.mokam@facsciences-uy1.cm' },
  { id: 'juvenal', name: 'Sineng Kengni Juvenal', role: 'Développeur full-stack · sécurité', position: 'Backend & Data', focus: 'APIs sécurisées, Rust, agents IA & cybersécurité', github: 'SKJUV', avatarUrl: 'https://github.com/SKJUV.png', email: 'sinengjuvenal@gmail.com' },
  { id: 'pierre', name: 'Tchinda Fogang Pierre Legrand', role: 'Développeur full-stack · sécurité', position: 'Backend & Data', focus: 'React/TypeScript, Node.js/Django & sécurité applicative', github: 'Tchinda-BL4Z3', avatarUrl: '/team/pierre.webp', email: 'pierre.tchinda@facsciences-uy1.cm' },
]

export function groupByPosition(members: TeamMember[]) {
  return POSITION_ORDER.map((position) => ({ position, members: members.filter((member) => member.position === position) })).filter((group) => group.members.length > 0)
}
