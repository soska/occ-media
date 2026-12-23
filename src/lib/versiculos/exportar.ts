import { crearZip } from '../zip';
import { dibujar } from './dibujar';
import type { Estado, Tamano } from './tipos';
import { slug } from './utiles';

function aBlob(estado: Estado, t: Tamano): Promise<Blob> {
  const k = parseFloat(estado.resolucion) || 1;
  const c = document.createElement('canvas');
  dibujar(estado, c, Math.round(t.w * k), Math.round(t.h * k));
  const tipo = estado.formato === 'jpg' ? 'image/jpeg' : 'image/png';
  return new Promise((ok, mal) =>
    c.toBlob((b) => (b ? ok(b) : mal(new Error('No se pudo exportar'))), tipo, 0.95),
  );
}

function nombreArchivo(estado: Estado, t: Tamano): string {
  const base = slug(estado.cita || 'versiculo');
  const doble = estado.resolucion === '2' ? '@2x' : '';
  return `versiculo-${base}-${t.id}-${t.w}x${t.h}${doble}.${estado.formato}`;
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

export async function descargarTamano(estado: Estado, t: Tamano) {
  descargar(await aBlob(estado, t), nombreArchivo(estado, t));
}

export async function descargarTodos(estado: Estado, tamanos: Tamano[]) {
  const archivos = [];
  for (const t of tamanos) {
    const b = await aBlob(estado, t);
    archivos.push({ nombre: nombreArchivo(estado, t), datos: new Uint8Array(await b.arrayBuffer()) });
  }
  descargar(crearZip(archivos), `versiculo-${slug(estado.cita)}-redes.zip`);
}
