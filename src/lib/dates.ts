/** "1º de dezembro de 2026": Brazilian style uses the ordinal for the first day of the month. */
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 de/, '1º de');

/** Rough reading time for Portuguese prose (~200 words/min). */
export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
