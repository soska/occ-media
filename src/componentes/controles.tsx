import type { ReactNode } from 'react';

// Piezas reutilizables del panel: sección plegable, campos, deslizadores, botones segmentados.

export function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <details open className="group border-t border-borde pb-3 pt-1.5">
      <summary className="flex cursor-pointer list-none items-center pb-1.5 pt-2.5 font-titulo text-base text-azul [&::-webkit-details-marker]:hidden">
        {titulo}
        <span className="ml-auto font-sans text-gris group-open:before:content-['–'] group-not-open:before:content-['+']" />
      </summary>
      {children}
    </details>
  );
}

export function Campo({ etiqueta, children, className = '' }: { etiqueta: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={`my-2 flex flex-col gap-[5px] text-[13px] font-medium text-gris ${className}`}>
      <span>{etiqueta}</span>
      {children}
    </label>
  );
}

const entrada =
  'w-full rounded-[10px] border border-borde bg-campo px-[11px] py-[9px] text-[15px] text-tinta focus:border-transparent focus:bg-white focus:outline-2 focus:outline-oro';

export function Texto(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input type="text" {...props} className={entrada} />;
}
export function AreaTexto(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${entrada} min-h-24 resize-y leading-[1.4]`} />;
}

interface RangoProps {
  etiqueta: ReactNode;
  valor: number;
  min: number;
  max: number;
  paso: number;
  onCambio: (v: number) => void;
  className?: string;
}
export function Rango({ etiqueta, valor, min, max, paso, onCambio, className }: RangoProps) {
  return (
    <Campo etiqueta={etiqueta} className={className}>
      <input type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => onCambio(parseFloat(e.target.value))} />
    </Campo>
  );
}

export function Check({ etiqueta, marcado, onCambio }: { etiqueta: string; marcado: boolean; onCambio: (v: boolean) => void }) {
  return (
    <label className="my-2 flex cursor-pointer items-center gap-2 text-sm">
      <input type="checkbox" className="size-4 accent-azul" checked={marcado} onChange={(e) => onCambio(e.target.checked)} />
      {etiqueta}
    </label>
  );
}

interface SegmentadoProps<T extends string> {
  valor: T;
  opciones: { valor: T; etiqueta: string; titulo?: string }[];
  onCambio: (v: T) => void;
}
export function Segmentado<T extends string>({ valor, opciones, onCambio }: SegmentadoProps<T>) {
  return (
    <div className="inline-flex self-start overflow-hidden rounded-[10px] border border-borde">
      {opciones.map((o) => (
        <button
          key={o.valor}
          type="button"
          title={o.titulo}
          onClick={() => onCambio(o.valor)}
          className={`border-borde px-3 py-[7px] text-sm not-first:border-l ${valor === o.valor ? 'bg-azul text-white' : 'bg-campo text-gris'}`}
        >
          {o.etiqueta}
        </button>
      ))}
    </div>
  );
}

type Variante = 'normal' | 'oro' | 'suave';
const VARIANTES: Record<Variante, string> = {
  normal: 'bg-white text-azul hover:bg-[#f0f2f8]',
  oro: 'border-oro bg-oro text-azul-2 hover:bg-oro-claro',
  suave: 'w-full bg-white font-medium text-gris hover:bg-[#f0f2f8]',
};
export function Boton({ variante = 'normal', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante }) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-[10px] border border-borde px-3.5 py-[9px] text-sm font-semibold transition active:scale-[.98] disabled:cursor-wait disabled:opacity-60 ${VARIANTES[variante]} ${className}`}
    />
  );
}
