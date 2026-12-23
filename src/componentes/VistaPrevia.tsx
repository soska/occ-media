import { useEffect, useRef, useState } from 'react';
import { TAMANOS } from '../datos/tamanos';
import { descargarTamano, descargarTodos, type FuncionDibujar } from '../lib/exportar';
import type { Tamano } from '../lib/tipos';
import { Boton } from './controles';

interface Props {
  /** Pinta el diseño. Debe cambiar de identidad solo cuando cambia el diseño (usa useCallback). */
  dibujar: FuncionDibujar;
  tamanoId: string;
  onTamano: (id: string) => void;
  formato: 'png' | 'jpg';
  onFormato: (f: 'png' | 'jpg') => void;
  resolucion: '1' | '2';
  onResolucion: (r: '1' | '2') => void;
  /** Inicio del nombre de los archivos exportados */
  nombreBase: string;
  /** false mientras se cargan las imágenes y fuentes */
  listo: boolean;
}

const selectMini = 'rounded-lg border border-borde bg-white px-2 py-1.5 text-sm text-tinta';

export default function VistaPrevia({ dibujar, tamanoId, onTamano, formato, onFormato, resolucion, onResolucion, nombreBase, listo }: Props) {
  const tamano = TAMANOS.find((t) => t.id === tamanoId) ?? TAMANOS[0];
  const opciones = { dibujar, formato, resolucion, nombreBase };
  const [ocupado, setOcupado] = useState<'uno' | 'todos' | null>(null);

  // Lienzo principal: se redibuja (una vez por cuadro) cada vez que cambia el diseño
  const lienzo = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!listo || !lienzo.current) return;
    const id = requestAnimationFrame(() => dibujar(lienzo.current!, tamano.w, tamano.h, tamano.id));
    return () => cancelAnimationFrame(id);
  }, [dibujar, tamano, listo]);

  // Miniaturas: se redibujan con una pequeña pausa para no frenar los controles
  const minis = useRef<Record<string, HTMLCanvasElement | null>>({});
  useEffect(() => {
    if (!listo) return;
    const id = setTimeout(() => {
      for (const t of TAMANOS) {
        const c = minis.current[t.id];
        if (!c) continue;
        const k = 260 / Math.max(t.w, t.h);
        dibujar(c, Math.round(t.w * k), Math.round(t.h * k), t.id);
      }
    }, 180);
    return () => clearTimeout(id);
  }, [dibujar, listo]);

  async function exportar(tipo: 'uno' | 'todos') {
    setOcupado(tipo);
    try {
      if (tipo === 'uno') await descargarTamano(opciones, tamano);
      else await descargarTodos(opciones, TAMANOS);
    } catch (e) {
      console.error(e);
      alert('No se pudo exportar la imagen. Si abriste el archivo directamente desde tu computadora, usa el sitio publicado o un servidor local (ver LEEME.md).');
    } finally {
      setOcupado(null);
    }
  }

  const elegirTamano = (t: Tamano, subir = false) => {
    onTamano(t.id);
    if (subir) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="flex flex-col items-center gap-4 overflow-y-auto px-7 pb-8 pt-[18px] max-[860px]:order-first max-[860px]:p-3.5">
      <div className="flex flex-wrap justify-center gap-2" role="tablist">
        {TAMANOS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            onClick={() => elegirTamano(t)}
            className={`flex items-center gap-2 rounded-full border py-1.5 pl-2.5 pr-3.5 text-sm ${
              t.id === tamano.id ? 'border-azul bg-azul text-white' : 'border-borde bg-white text-gris'
            }`}
          >
            <i className="block h-[18px] rounded-[3px] border-2 border-current" style={{ aspectRatio: `${t.w}/${t.h}` }} />
            <span>{t.nombre}</span>
          </button>
        ))}
      </div>

      <div className="flex w-full justify-center">
        <canvas
          ref={lienzo}
          style={{ aspectRatio: `${tamano.w} / ${tamano.h}` }}
          className={`h-auto max-h-[calc(100vh-290px)] w-auto max-w-full rounded-md bg-azul shadow-[0_10px_40px_rgba(32,51,95,.25)] transition-opacity duration-300 max-[860px]:max-h-[70vh] ${listo ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <div className="mr-1.5 text-right text-[13px] leading-[1.35] text-gris">
          <b className="font-semibold text-tinta">{tamano.nombre}</b> · {tamano.w}×{tamano.h} px
          <br />
          <span>{tamano.red}</span>
        </div>
        <label className="flex flex-col gap-0.5 text-xs text-gris">
          Formato
          <select className={selectMini} value={formato} onChange={(e) => onFormato(e.target.value as 'png' | 'jpg')}>
            <option value="png">PNG</option>
            <option value="jpg">JPG</option>
          </select>
        </label>
        <label className="flex flex-col gap-0.5 text-xs text-gris">
          Resolución
          <select className={selectMini} value={resolucion} onChange={(e) => onResolucion(e.target.value as '1' | '2')}>
            <option value="1">Normal</option>
            <option value="2">Doble (2×)</option>
          </select>
        </label>
        <Boton variante="oro" disabled={!!ocupado} onClick={() => exportar('uno')}>
          {ocupado === 'uno' ? 'Generando…' : '⬇ Descargar este tamaño'}
        </Boton>
        <Boton disabled={!!ocupado} onClick={() => exportar('todos')}>
          {ocupado === 'todos' ? 'Generando…' : '⬇ Todos los tamaños (.zip)'}
        </Boton>
      </div>

      <div className="flex w-full flex-wrap items-end justify-center gap-3.5 border-t border-borde pt-2">
        {TAMANOS.map((t) => (
          <button
            key={t.id}
            type="button"
            title={`${t.nombre} · ${t.w}×${t.h}`}
            onClick={() => elegirTamano(t, true)}
            className="flex flex-col items-center gap-1.5 rounded-lg border-0 bg-transparent p-1 text-xs text-gris hover:bg-[#e9ecf4]"
          >
            <canvas
              ref={(el) => { minis.current[t.id] = el; }}
              className="max-h-[130px] max-w-[170px] rounded-[4px] shadow-[0_3px_12px_rgba(32,51,95,.2)]"
            />
            <span>{t.nombre} · {t.w}×{t.h}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
