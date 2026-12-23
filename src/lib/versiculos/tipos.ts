// Tipos del generador de versículos

export type Alineacion = 'izquierda' | 'centro' | 'derecha';
export type PosicionPatron = 'arriba' | 'abajo' | 'ambos';

/** Todo el diseño en un objeto plano. Es lo que se guarda en localStorage. */
export interface Estado {
  texto: string;
  cita: string;
  version: string;
  alineacion: Alineacion;
  escalaTexto: number;
  posTexto: number;
  sombra: boolean;
  fondo: string;
  colorTexto: string;
  colorCita: string;
  logoPrincipal: string;
  logoAcento: string;
  elementos: string[];
  coloresElementos: string[];
  cantidad: number;
  escalaElementos: number;
  adentro: number;
  opacidad: number;
  giro: number;
  semilla: number;
  patron: string; // 'ninguno', 'banderines' o el id de un patrón
  patronPos: PosicionPatron;
  altoPatron: number;
  patronColor: string;
  patronColor2: string;
  logo: string;
  logoVisible: boolean;
  escalaLogo: number;
  tamano: string;
  formato: 'png' | 'jpg';
  resolucion: '1' | '2';
}

/** Campos de Estado que guardan un color (los que se eligen con el selector). */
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
  capas: 1 | 2;
  w: number;
  h: number;
}
export interface Recursos {
  elementos: Elemento[];
  patrones: Patron[];
  logos: Logo[];
}
