import { crearZip } from './zip';
import type { Tamano } from './tipos';

/** Función que pinta el diseño de una herramienta en un canvas de W×H. */
/** El id del tamaño permite que una herramienta aplique ajustes propios a cada formato. */
export type FuncionDibujar = (canvas: HTMLCanvasElement, W: number, H: number, tamanoId: string) => void;

export interface OpcionesExportar {
  dibujar: FuncionDibujar;
  formato: 'png' | 'jpg';
  resolucion: '1' | '2';
  /** Inicio del nombre del archivo, por ejemplo "versiculo-lucas-2-10-11" */
  nombreBase: string;
}

function aBlob(o: OpcionesExportar, t: Tamano): Promise<Blob> {
  const k = parseFloat(o.resolucion) || 1;
  const c = document.createElement('canvas');
  o.dibujar(c, Math.round(t.w * k), Math.round(t.h * k), t.id);
  const tipo = o.formato === 'jpg' ? 'image/jpeg' : 'image/png';
  return new Promise((ok, mal) =>
    c.toBlob((b) => (b ? ok(b) : mal(new Error('No se pudo exportar'))), tipo, 0.95),
  );
}

function nombreArchivo(o: OpcionesExportar, t: Tamano): string {
  const doble = o.resolucion === '2' ? '@2x' : '';
  return `${o.nombreBase}-${t.id}-${t.w}x${t.h}${doble}.${o.formato}`;
}

function descargar(blob: Blob, nombre: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function descargarTamano(o: OpcionesExportar, t: Tamano) {
  descargar(await aBlob(o, t), nombreArchivo(o, t));
}

export async function descargarTodos(o: OpcionesExportar, tamanos: Tamano[]) {
  const archivos = [];
  for (const t of tamanos) {
    const b = await aBlob(o, t);
    archivos.push({ nombre: nombreArchivo(o, t), datos: new Uint8Array(await b.arrayBuffer()) });
  }
  descargar(crearZip(archivos), `${o.nombreBase}-redes.zip`);
}
