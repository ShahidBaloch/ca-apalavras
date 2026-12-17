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

/** Licence fields Google Images reads; the terms page explains the licence. */
export function licenseFields() {
  return {
    license: SITE.url + '/termos-de-uso#imagens',
    acquireLicensePage: SITE.url + '/contato',
    creditText: SITE.name,
    copyrightNotice: `© 2026 ${SITE.name}`,
    creator: { '@type': 'Organization', name: SITE.name, url: SITE.url + '/' },
  };
}

export function imageSchema(src: string, alt: string, width = 960, height = 504) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: SITE.url + src,
    url: SITE.url + src,
    name: alt,
    description: alt,
    width,
    height,
    encodingFormat: 'image/webp',
    ...licenseFields(),
  };
}
