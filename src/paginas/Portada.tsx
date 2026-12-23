import { Link } from 'react-router-dom';
import Barra from '../componentes/Barra';
import Mascara from '../componentes/Mascara';
import { BASE_ASSETS } from '../datos/recursos';

// Estrellas de colores sobre la portada
const DECORACION = [
  { id: 'estrella8-gruesa', color: '#D89726', pos: { width: 300, right: -60, top: -90 } },
  { id: 'estrella4-curva', color: '#CF3CA3', pos: { width: 220, right: 200, bottom: -120 } },
  { id: 'estrella8-delgada', color: '#20C38A', pos: { width: 200, right: 330, top: -110 } },
];

export default function Portada() {
  return (
    <>
      <Barra />

      <section className="relative overflow-hidden bg-azul px-6 pb-[72px] pt-14 text-white">
        {DECORACION.map((d) => (
          <Mascara
            key={d.id}
            ruta={`elementos/${d.id}-a.png`}
            color={d.color}
            className="pointer-events-none absolute opacity-90"
            style={{ aspectRatio: '1', ...d.pos }}
          />
        ))}
        <div className="relative z-[1] mx-auto max-w-[1040px]">
          <h1 className="mb-3 text-[clamp(34px,5vw,56px)] leading-[1.05]">
            Herramientas de diseño<br />del Distrito Occidente
          </h1>
          <p className="max-w-[560px] text-[19px] opacity-85">
            Genera piezas para redes sociales con la identidad del distrito, sin instalar nada. Todo funciona en tu navegador.
          </p>
        </div>
      </section>

      <main className="relative z-[2] mx-auto -mt-9 mb-12 grid max-w-[1040px] grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5 px-6">
        <Link
          to="/versiculos"
          className="flex flex-col overflow-hidden rounded-[14px] bg-white no-underline shadow-[0_6px_24px_rgba(32,51,95,.12)] transition hover:-translate-y-[3px] hover:shadow-[0_12px_32px_rgba(32,51,95,.18)]"
        >
          <img src={`${BASE_ASSETS}portada-versiculos.jpg`} alt="Ejemplo de post de versículo" className="block aspect-[16/10] w-full bg-azul object-cover" />
          <div className="px-5 pb-[22px] pt-[18px]">
            <Etiqueta>Disponible</Etiqueta>
            <h2 className="mb-1.5 text-[21px]">Posts de versículos</h2>
            <p className="text-[15px] leading-snug text-gris">
              Escribe un versículo y su cita, elige elementos gráficos y colores, y exporta en los tamaños de cada red social.
            </p>
          </div>
        </Link>

        <Link
          to="/aviva26"
          className="flex flex-col overflow-hidden rounded-[14px] bg-white no-underline shadow-[0_6px_24px_rgba(32,51,95,.12)] transition hover:-translate-y-[3px] hover:shadow-[0_12px_32px_rgba(32,51,95,.18)]"
        >
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-azul p-10">
            <img src={`${BASE_ASSETS}logos/occidente-a.png`} alt="" className="w-3/5" />
          </div>
          <div className="px-5 pb-[22px] pt-[18px]">
            <Etiqueta>Disponible</Etiqueta>
            <h2 className="mb-1.5 text-[21px]">Aviva 26</h2>
            <p className="text-[15px] leading-snug text-gris">
              Posts para Aviva 26 con dos logos y posiciones fijas, definidas en un archivo que se puede editar.
            </p>
          </div>
        </Link>

        <div className="flex flex-col overflow-hidden rounded-[14px] bg-white opacity-65 shadow-[0_6px_24px_rgba(32,51,95,.12)]">
          <div className="aspect-[16/10] w-full bg-[repeating-linear-gradient(45deg,#e9ecf4_0_12px,#f2f4f9_12px_24px)]" />
          <div className="px-5 pb-[22px] pt-[18px]">
            <Etiqueta>Próximamente</Etiqueta>
            <h2 className="mb-1.5 text-[21px]">Anuncios de eventos</h2>
            <p className="text-[15px] leading-snug text-gris">Espacio reservado para la siguiente herramienta.</p>
          </div>
        </div>
      </main>

      <p className="p-6 text-center text-[13px] text-gris">Iglesia del Nazareno · Distrito Occidente · Equipo de medios</p>
    </>
  );
}

function Etiqueta({ children }: { children: string }) {
  return (
    <span className="mb-2 inline-block rounded-full bg-crema px-2 py-[3px] text-xs font-semibold uppercase tracking-[.04em] text-[#6c4c13]">
      {children}
    </span>
  );
}
