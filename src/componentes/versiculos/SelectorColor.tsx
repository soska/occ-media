import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as paleta from '../../lib/paleta';
import type { CampoColor } from '../../lib/versiculos/tipos';
import { contraste, elegir, igual } from '../../lib/versiculos/utiles';
import { Boton } from './controles';

export interface SelectorAbierto {
  campo: CampoColor;
  ancla: DOMRect;
}

interface Props {
  abierto: SelectorAbierto;
  actual: string;
  /** Color de referencia para el botón de azar (el fondo, o el texto si se está eligiendo el fondo) */
  referencia: string;
  onElegir: (hex: string) => void;
  onCerrar: () => void;
}

/** Ventanita para elegir un color de la paleta oficial, uno personalizado o uno al azar. */
export default function SelectorColor({ abierto, actual, referencia, onElegir, onCerrar }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const [hexTexto, setHexTexto] = useState(actual);

  useEffect(() => setHexTexto(actual), [actual]);

  // Se coloca debajo del campo (o encima, si abajo no cabe)
  useLayoutEffect(() => {
    const el = caja.current;
    if (!el) return;
    const r = abierto.ancla;
    let top = r.bottom + 6;
    if (top + el.offsetHeight > window.innerHeight - 8) top = Math.max(8, r.top - el.offsetHeight - 6);
    setPos({ left: Math.max(8, Math.min(r.left, window.innerWidth - el.offsetWidth - 12)), top });
  }, [abierto]);

  // Se cierra al hacer clic afuera o con Escape
  useEffect(() => {
    const afuera = (ev: MouseEvent) => {
      const el = ev.target as HTMLElement;
      if (!caja.current?.contains(el) && !el.closest('[data-campo-color]')) onCerrar();
    };
    const tecla = (ev: KeyboardEvent) => ev.key === 'Escape' && onCerrar();
    document.addEventListener('mousedown', afuera);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('mousedown', afuera);
      document.removeEventListener('keydown', tecla);
    };
  }, [onCerrar]);

  const esHex = (v: string) => /^#[0-9a-f]{6}$/i.test(v);

  function colorAlAzar() {
    const campo = abierto.campo;
    const base = campo === 'fondo' ? paleta.fondos : paleta.todos;
    const minimo = campo.startsWith('logo') || campo.startsWith('patron') ? 1.8 : 3;
    const ok = base.filter((c) => contraste(c, referencia) >= minimo);
    onElegir(elegir(ok.length ? ok : base).toUpperCase());
  }

  const fila = (lista: string[], titulo?: string) => (
    <div className="mb-1 grid grid-cols-6 gap-1" title={titulo}>
      {lista.map((hex) => (
        <button
          key={hex}
          type="button"
          title={`${paleta.nombreDeColor(hex)} · ${hex}`}
          onClick={() => { onElegir(hex); onCerrar(); }}
          style={{ background: hex }}
          className={`aspect-square rounded-md shadow-[inset_0_0_0_1px_rgba(0,0,0,.1)] hover:scale-110 ${igual(hex, actual) ? 'outline-2 outline-offset-2 outline-azul' : ''}`}
        />
      ))}
    </div>
  );

  const titulo = 'mb-1.5 mt-1 text-[11px] font-semibold uppercase tracking-[.06em] text-gris';

  return (
    <div
      ref={caja}
      style={pos}
      className="fixed z-50 w-[252px] rounded-[14px] bg-white p-3 shadow-[0_16px_48px_rgba(20,30,60,.28)]"
    >
      <div className={titulo}>Colores institucionales</div>
      {fila(paleta.institucionales.map((c) => c.hex))}
      <div className={titulo}>Colores de México</div>
      {paleta.familias.map((f) => <div key={f.nombre}>{fila(f.tonos, f.nombre)}</div>)}
      <div className="mt-2.5 flex items-center gap-1.5">
        <input
          type="color"
          value={actual}
          aria-label="Color personalizado"
          onChange={(e) => onElegir(e.target.value.toUpperCase())}
          className="h-[34px] w-9 rounded-lg border border-borde bg-white p-0.5"
        />
        <input
          type="text"
          value={hexTexto}
          maxLength={7}
          spellCheck={false}
          aria-label="Código HEX"
          onChange={(e) => {
            const v = e.target.value.trim();
            const hex = v.startsWith('#') ? v : `#${v}`;
            setHexTexto(e.target.value);
            if (esHex(hex)) onElegir(hex.toUpperCase());
          }}
          className="min-w-0 flex-1 rounded-lg border border-borde px-2 py-[7px] font-mono text-[13px]"
        />
        <Boton className="px-2.5 py-1.5" onClick={colorAlAzar}>🎲</Boton>
      </div>
    </div>
  );
}
