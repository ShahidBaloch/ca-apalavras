export const SITE = {
  name: 'Caça Palavras Online',
  url: 'https://cacapalavrasonline.com',
  domain: 'cacapalavrasonline.com',
  locale: 'pt_BR',
  /** Public contact address. Create this mailbox on the domain before launch. */
  contactEmail: 'contato@cacapalavrasonline.com',
  /** Google Analytics 4 measurement ID. Loaded only on the live domain (see Layout.astro). */
  gaId: 'G-8BC1RLWP5E',
  /** Date shown on the legal pages. */
  legalUpdated: '17 de dezembro de 2026',
};

export const NAV = [
  { href: '/', label: 'Jogar' },
  { href: '/caca-palavras-para-imprimir', label: 'Imprimir' },
  { href: '/criar-caca-palavras', label: 'Criar' },
  { href: '/facil', label: 'Fácil' },
  { href: '/dificil', label: 'Difícil' },
  { href: '/infantil', label: 'Infantil' },
  { href: '/temas', label: 'Temas' },
  { href: '/blog', label: 'Blog' },
];

export const LEGAL = [
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
  { href: '/privacidade', label: 'Política de Privacidade' },
  { href: '/termos-de-uso', label: 'Termos de Uso' },
  { href: '/politica-de-cookies', label: 'Política de Cookies' },
  { href: '/aviso-legal', label: 'Aviso Legal' },
];
