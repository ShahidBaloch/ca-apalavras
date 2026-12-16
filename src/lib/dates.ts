export const fmtDate = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Rough reading time for Portuguese prose (~200 words/min). */
export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
