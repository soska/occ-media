import { useState } from 'react';
import { buscarLogo, coloresDe, disenoPara, INDICE_LOGO_INFERIOR, INDICE_LOGO_SUPERIOR, LOGOS_DISPONIBLES } from '../../datos/aviva26';
import { BASE_ASSETS } from '../../datos/recursos';
import { VERSIONES } from '../../datos/versiones';
import type { Colores, Estado } from '../../lib/aviva26/tipos';
import { rutasLogo } from '../../lib/imagenes';
import type { CampoColor } from '../../lib/tipos';
import CampoDeColor from '../CampoDeColor';
import { AreaTexto, Boton, Campo, Seccion, Texto } from '../controles';
import SelectorColor, { type SelectorAbierto } from '../SelectorColor';

interface Props {
  estado: Estado;
  cambiar: (parcial: Partial<Estado>) => void;
  restablecer: () => void;
}

interface SelectorLogoProps {
  actual: string | undefined;
  fondo: string;
  onElegir: (id: string) => void;
}

/** Cuadrícula para elegir un logo. Los logos a todo color usan su propio fondo de miniatura. */
function SelectorLogo({ actual, fondo, onElegir }: SelectorLogoProps) {
  return (
    <div className="my-1.5 grid grid-cols-5 gap-1.5">
      {LOGOS_DISPONIBLES.map((l) => (
        <button
          key={l.id}
          type="button"
          title={l.nombre}
          onClick={() => onElegir(l.id)}
          style={{ background: l.fondoMiniatura ?? fondo }}
          className={`flex aspect-square items-center justify-center rounded-[10px] border-2 p-[7px] ${
            actual === l.id ? 'border-oro shadow-[0_0_0_2px_var(--color-azul)]' : 'border-transparent hover:border-[#b9c0d6]'
          }`}
        >
          <img src={`${BASE_ASSETS}${rutasLogo(l)[0]}`} alt={l.nombre} className="max-h-full max-w-full" />
        </button>
      ))}
    </div>
  );
}

export default function PanelControles({ estado, cambiar, restablecer }: Props) {
  const [selector, setSelector] = useState<SelectorAbierto | null>(null);
  const colores = coloresDe(estado);

  // Los logos que se están usando (los ajustes por tamaño no cambian cuál logo es)
  const logos = disenoPara('ig-cuadrado', estado).logos;
  const idSuperior = logos[INDICE_LOGO_SUPERIOR]?.id;
  const idInferior = logos[INDICE_LOGO_INFERIOR]?.id;
  const capasEnUso = logos.map((l) => buscarLogo(l.id)?.capas ?? 0);
  const hayRecoloreable = capasEnUso.some((c) => c > 0); // los logos a todo color no se recolorean
  const hayAcento = capasEnUso.some((c) => c === 2);

  const campoColor = (campo: keyof Colores, etiqueta: string) => (
    <CampoDeColor campo={campo} etiqueta={etiqueta} hex={colores[campo]} onAbrir={(c, ancla) => setSelector({ campo: c, ancla })} />
  );

  return (
    <aside className="overflow-y-auto border-r border-borde bg-white px-[18px] pb-7 pt-4 max-[860px]:overflow-visible max-[860px]:border-r-0">
      <Seccion titulo="Texto">
        <Campo etiqueta="Versículo">
          <AreaTexto rows={5} value={estado.texto} onChange={(e) => cambiar({ texto: e.target.value })} />
        </Campo>
        <div className="flex items-end gap-3">
          <Campo etiqueta="Cita" className="flex-1">
            <Texto value={estado.cita} placeholder="Lucas 2:10-11" onChange={(e) => cambiar({ cita: e.target.value })} />
          </Campo>
          <Campo etiqueta="Versión" className="w-28">
            <Texto value={estado.version} list="versiones" placeholder="RVR1960" onChange={(e) => cambiar({ version: e.target.value })} />
            <datalist id="versiones">{VERSIONES.map((v) => <option key={v} value={v} />)}</datalist>
          </Campo>
        </div>
      </Seccion>

      <Seccion titulo="Colores">
        <div className="my-1.5 grid grid-cols-2 gap-2">
          {campoColor('fondo', 'Fondo')}
          {campoColor('colorTexto', 'Texto')}
          {campoColor('colorCita', 'Cita')}
          {hayRecoloreable && campoColor('logoPrincipal', 'Logos')}
          {hayAcento && campoColor('logoAcento', 'Logos (acento)')}
        </div>
      </Seccion>

      <Seccion titulo="Logo superior">
        <SelectorLogo actual={idSuperior} fondo={colores.fondo} onElegir={(logoSuperior) => cambiar({ logoSuperior })} />
      </Seccion>

      <Seccion titulo="Logo inferior">
        <SelectorLogo actual={idInferior} fondo={colores.fondo} onElegir={(logoInferior) => cambiar({ logoInferior })} />
      </Seccion>

      <p className="my-3 rounded-[10px] bg-fondo p-3 text-[13px] leading-snug text-gris">
        La posición y el tamaño de los logos y del texto, y los logos que se muestran al abrir, se definen en{' '}
        <code className="font-mono text-tinta">src/datos/aviva26.json</code>.
      </p>

      <div className="border-t border-borde pt-4">
        <Boton variante="suave" onClick={restablecer}>Restablecer diseño original</Boton>
      </div>

      {selector && (
        <SelectorColor
          abierto={selector}
          actual={colores[selector.campo as keyof Colores]}
          referencia={selector.campo === 'fondo' ? colores.colorTexto : colores.fondo}
          onElegir={(hex) => cambiar({ colores: { ...estado.colores, [selector.campo as CampoColor]: hex } })}
          onCerrar={() => setSelector(null)}
        />
      )}
    </aside>
  );
}
