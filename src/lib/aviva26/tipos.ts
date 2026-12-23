// Tipos de la herramienta Aviva 26. El diseño base vive en src/datos/aviva26.json.

export type AnclaX = 'izquierda' | 'centro' | 'derecha';
export type AnclaY = 'arriba' | 'centro' | 'abajo';

export interface LogoDiseno {
  nombre?: string;
  /** id del logo en recursos.json (ver public/assets/logos) */
  id: string;
  x: number;
  y: number;
  ancho: number;
  anclaX: AnclaX;
  anclaY: AnclaY;
}

export interface BloqueTexto {
  x: number;
  y: number;
  ancho: number;
  alto: number;
  anclaX: AnclaX;
  anclaY: AnclaY;
  alineacion: AnclaX;
  alineacionVertical: AnclaY;
  tamano: number;
  interlineado: number;
}

export interface BloqueCita {
  tamano: number;
  separacion: number;
}

export interface Colores {
  fondo: string;
  colorTexto: string;
  colorCita: string;
  logoPrincipal: string;
  logoAcento: string;
}

/** Parte del diseño que puede cambiar para un tamaño específico */
export interface Ajuste {
  logos?: Partial<LogoDiseno>[];
  bloqueTexto?: Partial<BloqueTexto>;
  bloqueCita?: Partial<BloqueCita>;
}

/** Forma del archivo aviva26.json */
export interface DisenoBase {
  texto: string;
  cita: string;
  version: string;
  colores: Colores;
  logos: LogoDiseno[];
  bloqueTexto: BloqueTexto;
  bloqueCita: BloqueCita;
  ajustes: Record<string, Ajuste>;
}

/** Diseño ya resuelto para un tamaño (base + ajustes) */
export interface DisenoResuelto {
  logos: LogoDiseno[];
  bloqueTexto: BloqueTexto;
  bloqueCita: BloqueCita;
}

/** Lo que cambia quien usa la herramienta; se guarda en localStorage. */
export interface Estado {
  texto: string;
  cita: string;
  version: string;
  /** Solo los colores que la persona cambió; el resto sale del JSON */
  colores: Partial<Colores>;
  /** Logos elegidos en el panel; null = el que diga aviva26.json */
  logoSuperior: string | null;
  logoInferior: string | null;
  tamano: string;
  formato: 'png' | 'jpg';
  resolucion: '1' | '2';
}
