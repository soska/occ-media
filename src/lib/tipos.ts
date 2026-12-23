// Tipos compartidos por todas las herramientas

/** Campos de color de una herramienta que guardan un color (los que se eligen con el selector). */
export type CampoColor =
  | 'fondo' | 'colorTexto' | 'colorCita' | 'logoPrincipal' | 'logoAcento' | 'patronColor' | 'patronColor2';

export interface Tamano {
  id: string;
  nombre: string;
  red: string;
  w: number;
  h: number;
}

// Datos de recursos.json (lo genera scripts/preparar-recursos.py)
export interface Elemento {
  id: string;
  nombre: string;
  grupo: string;
  capas: 1 | 2;
  w: number;
  h: number;
  secundario?: 'fijo';
  colorFijo?: string;
}
export interface Patron {
  id: string;
  nombre: string;
  capas: 0 | 1 | 2; // 0 = imagen a todo color, sin recolorear
  w: number;
  h: number;
}
export interface Logo {
  id: string;
  nombre: string;
  capas: 0 | 1 | 2; // 0 = imagen a todo color, sin recolorear
  /** Fondo para la miniatura en el panel (solo logos a todo color que no se ven sobre el fondo del diseño) */
  fondoMiniatura?: string;
  w: number;
  h: number;
}
export interface Recursos {
  elementos: Elemento[];
  patrones: Patron[];
  logos: Logo[];
}
