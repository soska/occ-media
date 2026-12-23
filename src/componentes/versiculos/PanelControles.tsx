import { useState } from 'react';
import { BASE_ASSETS, RECURSOS } from '../../datos/recursos';
import * as paleta from '../../lib/paleta';
import { coloresAlAzar, nuevaSemilla, todoAlAzar } from '../../lib/versiculos/aleatorio';
import type { CampoColor, Estado } from '../../lib/versiculos/tipos';
import { igual } from '../../lib/versiculos/utiles';
import Mascara from '../Mascara';
import CampoDeColor from './CampoDeColor';
import { AreaTexto, Boton, Campo, Check, Rango, Seccion, Segmentado, Texto } from './controles';
import SelectorColor, { type SelectorAbierto } from './SelectorColor';

interface Props {
  estado: Estado;
  cambiar: (parcial: Partial<Estado>) => void;
  restablecer: () => void;
}

const VERSIONES = ['RVR1960', 'NVI', 'NTV', 'DHH', 'LBLA', 'TLA', 'PDT', 'RVC', 'BLP'];

/** Casilla de elemento/patrón/logo seleccionable */
const opcion = (activa: boolean, extra = '') =>
  `flex aspect-square items-center justify-center rounded-[10px] border-2 p-1.5 hover:border-[#b9c0d6] ${extra} ${
    activa ? 'border-azul bg-[#e8ecf6] hover:border-azul' : 'border-transparent bg-[#f2f4f9]'
  }`;

export default function PanelControles({ estado, cambiar, restablecer }: Props) {
  const [selector, setSelector] = useState<SelectorAbierto | null>(null);
  const abrirSelector = (campo: CampoColor, ancla: DOMRect) => setSelector({ campo, ancla });
  const campoColor = (campo: CampoColor, etiqueta: string) => (
    <CampoDeColor campo={campo} etiqueta={etiqueta} hex={estado[campo]} onAbrir={abrirSelector} />
  );

  const patron = RECURSOS.patrones.find((p) => p.id === estado.patron);
  const hayPatron = estado.patron !== 'ninguno';
  const esBanderines = estado.patron === 'banderines';
  const logo = RECURSOS.logos.find((l) => l.id === estado.logo);

  function alternarElemento(id: string) {
    const sel = new Set(estado.elementos);
    if (sel.has(id)) sel.delete(id);
    else sel.add(id);
    cambiar({ elementos: RECURSOS.elementos.map((e) => e.id).filter((x) => sel.has(x)) });
  }

  function alternarColorElemento(hex: string) {
    const i = estado.coloresElementos.findIndex((c) => igual(c, hex));
    if (i < 0) cambiar({ coloresElementos: [...estado.coloresElementos, hex] });
    else if (estado.coloresElementos.length > 1) cambiar({ coloresElementos: estado.coloresElementos.filter((_, j) => j !== i) });
  }

  return (
    <aside className="overflow-y-auto border-r border-borde bg-white px-[18px] pb-7 pt-4 max-[860px]:overflow-visible max-[860px]:border-r-0">
      <div className="sticky -top-4 z-[3] mb-2.5 flex gap-2 bg-white pb-2.5 pt-3">
        <Boton variante="oro" className="flex-1 px-1.5" title="Cambia colores, elementos y patrón" onClick={() => cambiar(todoAlAzar())}>🎲 Al azar</Boton>
        <Boton className="flex-1 px-1.5" onClick={() => cambiar(coloresAlAzar())}>🎨 Colores</Boton>
        <Boton className="flex-1 px-1.5" title="Reacomoda los elementos" onClick={() => cambiar({ semilla: nuevaSemilla() })}>🔀 Barajar</Boton>
      </div>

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
        <div className="flex items-end gap-3">
          <div className="my-2 flex flex-col gap-[5px] text-[13px] font-medium text-gris">
            <span>Alineación</span>
            <Segmentado
              valor={estado.alineacion}
              onCambio={(alineacion) => cambiar({ alineacion })}
              opciones={[
                { valor: 'izquierda', etiqueta: '⟸', titulo: 'Izquierda' },
                { valor: 'centro', etiqueta: '≡', titulo: 'Centro' },
                { valor: 'derecha', etiqueta: '⟹', titulo: 'Derecha' },
              ]}
            />
          </div>
          <Rango className="flex-1" etiqueta="Tamaño del texto" valor={estado.escalaTexto} min={0.6} max={1.5} paso={0.02} onCambio={(escalaTexto) => cambiar({ escalaTexto })} />
        </div>
        <Rango etiqueta="Posición vertical" valor={estado.posTexto} min={0} max={1} paso={0.01} onCambio={(posTexto) => cambiar({ posTexto })} />
        <Check etiqueta="Sombra suave detrás del texto" marcado={estado.sombra} onCambio={(sombra) => cambiar({ sombra })} />
      </Seccion>

      <Seccion titulo="Colores">
        <div className="my-1.5 grid grid-cols-2 gap-2">
          {campoColor('fondo', 'Fondo')}
          {campoColor('colorTexto', 'Texto')}
          {campoColor('colorCita', 'Cita')}
          {campoColor('logoPrincipal', 'Logo')}
          {logo?.capas === 2 && campoColor('logoAcento', 'Logo (acento)')}
        </div>
      </Seccion>

      <Seccion titulo="Elementos gráficos">
        <p className="mb-2 text-[13px] text-gris">Toca los elementos que quieres usar.</p>
        <div className="grid grid-cols-5 gap-1.5">
          {RECURSOS.elementos.map((e) => {
            const activo = estado.elementos.includes(e.id);
            return (
              <button key={e.id} type="button" title={e.nombre} onClick={() => alternarElemento(e.id)} className={opcion(activo)}>
                <Mascara ruta={`elementos/${e.id}-a.png`} color={activo ? estado.coloresElementos[0] || '#20335F' : '#b9bfd3'} className="size-full" />
              </button>
            );
          })}
        </div>
        <Campo etiqueta="Colores de los elementos">
          <div className="flex flex-wrap gap-1.5">
            {paleta.elementos.map((hex) => (
              <button
                key={hex}
                type="button"
                title={paleta.nombreDeColor(hex)}
                onClick={() => alternarColorElemento(hex)}
                style={{ background: hex }}
                className={`size-7 rounded-full border-2 border-transparent p-0 shadow-[inset_0_0_0_1px_rgba(0,0,0,.1)] ${
                  estado.coloresElementos.some((c) => igual(c, hex)) ? 'outline-2 outline-offset-2 outline-azul' : 'opacity-35'
                }`}
              />
            ))}
          </div>
        </Campo>
        <Rango etiqueta={<>Cantidad <b className="font-semibold text-tinta">{estado.cantidad}</b></>} valor={estado.cantidad} min={0} max={12} paso={1} onCambio={(cantidad) => cambiar({ cantidad })} />
        <Rango etiqueta="Tamaño" valor={estado.escalaElementos} min={0.4} max={1.6} paso={0.02} onCambio={(escalaElementos) => cambiar({ escalaElementos })} />
        <Rango etiqueta="Hacia el centro" valor={estado.adentro} min={-0.1} max={0.35} paso={0.01} onCambio={(adentro) => cambiar({ adentro })} />
        <Rango etiqueta="Opacidad" valor={estado.opacidad} min={0.15} max={1} paso={0.01} onCambio={(opacidad) => cambiar({ opacidad })} />
        <Rango etiqueta="Giro" valor={estado.giro} min={0} max={1} paso={0.01} onCambio={(giro) => cambiar({ giro })} />
      </Seccion>

      <Seccion titulo="Patrón">
        <div className="mb-1.5 grid grid-cols-4 gap-1.5">
          {[{ id: 'ninguno', nombre: 'Ninguno', capas: 1 }, ...RECURSOS.patrones, { id: 'banderines', nombre: 'Banderines', capas: 1 }].map((p) => (
            <button key={p.id} type="button" title={p.nombre} onClick={() => cambiar({ patron: p.id })} className={`${opcion(estado.patron === p.id)} !aspect-[2/1] !px-2 text-xs text-gris`}>
              {p.id === 'ninguno' ? (
                <span>Ninguno</span>
              ) : p.id === 'banderines' ? (
                <span className="flex size-full gap-0.5">
                  {['#D89726', '#20C38A', '#2066C3', '#CF3CA3'].map((c) => (
                    <Mascara key={c} ruta="elementos/banderin-a.png" color={c} className="flex-1" />
                  ))}
                </span>
              ) : p.capas === 0 ? (
                <img src={`${BASE_ASSETS}elementos/patron-${p.id}.png`} alt="" className="max-h-full max-w-full" />
              ) : (
                <Mascara ruta={`elementos/patron-${p.id}-a.png`} color={estado.patronColor} className="size-full" />
              )}
            </button>
          ))}
        </div>
        {hayPatron && (
          <>
            <div className="my-2 flex flex-col gap-[5px] text-[13px] font-medium text-gris">
              <span>Ubicación</span>
              <Segmentado
                valor={estado.patronPos}
                onCambio={(patronPos) => cambiar({ patronPos })}
                opciones={[
                  { valor: 'arriba', etiqueta: 'Arriba' },
                  { valor: 'abajo', etiqueta: 'Abajo' },
                  { valor: 'ambos', etiqueta: 'Ambos' },
                ]}
              />
            </div>
            <Rango etiqueta="Alto del patrón" valor={estado.altoPatron} min={0.04} max={0.3} paso={0.005} onCambio={(altoPatron) => cambiar({ altoPatron })} />
            <div className="my-1.5 grid grid-cols-2 gap-2">
              {patron && patron.capas > 0 && campoColor('patronColor', 'Color del patrón')}
              {(esBanderines || patron?.capas === 2) && campoColor('patronColor2', esBanderines ? 'Color del cordón' : 'Segundo color')}
            </div>
          </>
        )}
      </Seccion>

      <Seccion titulo="Logo">
        <Check etiqueta="Mostrar logo" marcado={estado.logoVisible} onCambio={(logoVisible) => cambiar({ logoVisible })} />
        <div className="my-1.5 grid grid-cols-5 gap-1.5">
          {RECURSOS.logos.map((l) => (
            <button
              key={l.id}
              type="button"
              title={l.nombre}
              onClick={() => cambiar({ logo: l.id })}
              style={{ background: estado.fondo }}
              className={`flex aspect-square items-center justify-center rounded-[10px] border-2 p-[7px] ${
                estado.logo === l.id ? 'border-oro shadow-[0_0_0_2px_var(--color-azul)]' : 'border-transparent hover:border-[#b9c0d6]'
              }`}
            >
              <img src={`${BASE_ASSETS}logos/${l.id}-a.png`} alt={l.nombre} className="max-h-full max-w-full" />
            </button>
          ))}
        </div>
        <Rango etiqueta="Tamaño del logo" valor={estado.escalaLogo} min={0.5} max={1.6} paso={0.02} onCambio={(escalaLogo) => cambiar({ escalaLogo })} />
      </Seccion>

      <div className="border-t border-borde pt-4">
        <Boton variante="suave" onClick={restablecer}>Restablecer diseño original</Boton>
      </div>

      {selector && (
        <SelectorColor
          abierto={selector}
          actual={estado[selector.campo]}
          referencia={selector.campo === 'fondo' ? estado.colorTexto : estado.fondo}
          onElegir={(hex) => cambiar({ [selector.campo]: hex })}
          onCerrar={() => setSelector(null)}
        />
      )}
    </aside>
  );
}
