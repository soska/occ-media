import { useCallback, useEffect, useState } from 'react';
import Barra from '../componentes/Barra';
import PanelControles from '../componentes/versiculos/PanelControles';
import VistaPrevia from '../componentes/versiculos/VistaPrevia';
import { cargarRecursos } from '../lib/versiculos/imagenes';
import { cargarEstado, guardarEstado, PREDETERMINADO } from '../lib/versiculos/estado';
import type { Estado } from '../lib/versiculos/tipos';

/** Generador de posts de versículos: el panel edita `estado` y la vista previa lo dibuja. */
export default function Versiculos() {
  const [estado, setEstado] = useState<Estado>(cargarEstado);
  const [listo, setListo] = useState(false);

  useEffect(() => { cargarRecursos().then(() => setListo(true)); }, []);
  useEffect(() => guardarEstado(estado), [estado]);

  const cambiar = useCallback((parcial: Partial<Estado>) => setEstado((e) => ({ ...e, ...parcial })), []);

  // Vuelve al diseño original pero conserva el texto y el tamaño elegido
  const restablecer = useCallback(
    () => setEstado((e) => ({ ...PREDETERMINADO, texto: e.texto, cita: e.cita, version: e.version, tamano: e.tamano })),
    [],
  );

  return (
    <div className="flex h-screen flex-col overflow-hidden max-[860px]:h-auto max-[860px]:overflow-visible">
      <Barra titulo="Posts de versículos" />
      <div className="grid min-h-0 flex-1 grid-cols-[380px_1fr] max-[860px]:grid-cols-1">
        <PanelControles estado={estado} cambiar={cambiar} restablecer={restablecer} />
        <VistaPrevia estado={estado} cambiar={cambiar} listo={listo} />
      </div>
    </div>
  );
}
