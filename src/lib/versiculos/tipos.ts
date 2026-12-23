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
