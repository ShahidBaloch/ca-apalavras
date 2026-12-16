import { SITE } from '../data/site';

export function gameSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: SITE.url + path,
    applicationCategory: 'GameApplication',
    genre: 'Caça palavras',
    operatingSystem: 'Any',
    browserRequirements: 'Requer JavaScript',
    inLanguage: 'pt-BR',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url + '/',
    inLanguage: 'pt-BR',
  };
}
