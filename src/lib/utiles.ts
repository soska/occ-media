// Utilidades: números al azar con semilla, contraste de colores y nombres de archivo.

/** Generador aleatorio con semilla: la misma semilla da siempre la misma secuencia. */
export function rngDe(semilla: number): () => number {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Aleatorio "de verdad" para los botones de azar. */
export const azar = rngDe((Date.now() ^ (Math.random() * 1e9)) >>> 0);

export const elegir = <T,>(lista: T[], rng: () => number = azar): T => lista[Math.floor(rng() * lista.length)];

export function barajar<T>(lista: T[], rng: () => number): T[] {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function luminancia(hex: string): number {
  const v = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}

/** Relación de contraste WCAG entre dos colores (1 a 21). */
export function contraste(a: string, b: string): number {
  const la = luminancia(a);
  const lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export const igual = (a?: string, b?: string) => (a || '').toUpperCase() === (b || '').toUpperCase();

/** "Lucas 2:10-11" → "lucas-2-10-11" (para nombres de archivo). */
export function slug(t: string): string {
  return (
    (t || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'versiculo'
  );
}
