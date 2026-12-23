import type { Tamano } from '../lib/versiculos/tipos';

// Para agregar una red social, añade una entrada aquí.
export const TAMANOS: Tamano[] = [
  { id: 'ig-cuadrado', nombre: 'Cuadrado', red: 'Instagram · Facebook', w: 1080, h: 1080 },
  { id: 'ig-vertical', nombre: 'Vertical 4:5', red: 'Instagram · Facebook', w: 1080, h: 1350 },
  { id: 'historia', nombre: 'Historia 9:16', red: 'Historias · Reels · Estados de WhatsApp · TikTok', w: 1080, h: 1920 },
  { id: 'horizontal', nombre: 'Horizontal', red: 'Facebook · enlaces', w: 1200, h: 630 },
  { id: 'panoramico', nombre: 'Panorámico 16:9', red: 'X · YouTube', w: 1600, h: 900 },
];
