import { useCallback, useEffect, useState } from 'react';
import Barra from '../componentes/Barra';
import PanelControles from '../componentes/aviva26/PanelControles';
import VistaPrevia from '../componentes/VistaPrevia';
import { dibujar } from '../lib/aviva26/dibujar';
import { cargarEstado, guardarEstado, PREDETERMINADO } from '../lib/aviva26/estado';
import type { Estado } from '../lib/aviva26/tipos';
import { LOGOS_AVIVA } from '../datos/aviva26';
import { cargarImagen, cargarRecursos, rutasLogo } from '../lib/imagenes';
import { slug } from '../lib/utiles';

/** Aviva 26: como versículos, pero con posiciones fijas definidas en src/datos/aviva26.json. */
export default function Aviva26() {
  const [estado, setEstado] = useState<Estado>(cargarEstado);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    Promise.all([cargarRecursos(), ...LOGOS_AVIVA.flatMap(rutasLogo).map(cargarImagen)]).then(() => setListo(true));
  }, []);
  useEffect(() => guardarEstado(estado), [estado]);

  const cambiar = useCallback((parcial: Partial<Estado>) => setEstado((e) => ({ ...e, ...parcial })), []);
  const restablecer = useCallback(() => setEstado((e) => ({ ...PREDETERMINADO, tamano: e.tamano })), []);

  const pintar = useCallback(
    (canvas: HTMLCanvasElement, W: number, H: number, tamanoId: string) => dibujar(estado, canvas, W, H, tamanoId),
    [estado],
  );

  return (
    <div className="flex h-screen flex-col overflow-hidden max-[860px]:h-auto max-[860px]:overflow-visible">
      <Barra titulo="Aviva 26" />
      <div className="grid min-h-0 flex-1 grid-cols-[380px_1fr] max-[860px]:grid-cols-1">
        <PanelControles estado={estado} cambiar={cambiar} restablecer={restablecer} />
        <VistaPrevia
          dibujar={pintar}
          listo={listo}
          tamanoId={estado.tamano}
          onTamano={(tamano) => cambiar({ tamano })}
          formato={estado.formato}
          onFormato={(formato) => cambiar({ formato })}
          resolucion={estado.resolucion}
          onResolucion={(resolucion) => cambiar({ resolucion })}
          nombreBase={`aviva26-${slug(estado.cita || 'aviva26')}`}
        />
      </div>
    </div>
  );
}
