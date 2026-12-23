import { buscarLogo, coloresDe, disenoPara } from '../../datos/aviva26';
import { imagen, rutasLogo, tenido } from '../imagenes';
import { envolver } from '../texto';
import type { AnclaX, AnclaY, Estado } from './tipos';

const desplazamientoX = (ancla: AnclaX, ancho: number) => (ancla === 'centro' ? ancho / 2 : ancla === 'derecha' ? ancho : 0);
const desplazamientoY = (ancla: AnclaY, alto: number) => (ancla === 'centro' ? alto / 2 : ancla === 'abajo' ? alto : 0);

/**
 * Pinta el diseño de Aviva 26 en un canvas de W×H.
 * Todas las posiciones salen de src/datos/aviva26.json (en % del lienzo); aquí no hay azar.
 * Orden: fondo → logos → texto.
 */
export function dibujar(estado: Estado, canvas: HTMLCanvasElement, W: number, H: number, tamanoId: string) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const colores = coloresDe(estado);
  const diseno = disenoPara(tamanoId, estado);

  ctx.fillStyle = colores.fondo;
  ctx.fillRect(0, 0, W, H);

  // Logos
  for (const l of diseno.logos) {
    const logo = buscarLogo(l.id);
    if (!logo) { console.warn(`aviva26.json: no existe el logo "${l.id}"`); continue; }
    const rutas = rutasLogo(logo);
    // Los logos a todo color (capas 0) se dibujan tal cual, con la proporción real de su imagen
    const completo = logo.capas === 0 ? imagen(rutas[0]) : null;
    if (logo.capas === 0 && !completo) continue;
    const proporcion = completo ? completo.naturalHeight / completo.naturalWidth : logo.h / logo.w;
    const lw = (W * l.ancho) / 100;
    const lh = lw * proporcion;
    const x = (W * l.x) / 100 - desplazamientoX(l.anclaX, lw);
    const y = (H * l.y) / 100 - desplazamientoY(l.anclaY, lh);
    if (completo) { ctx.drawImage(completo, x, y, lw, lh); continue; }
    const a = tenido(rutas[0], colores.logoPrincipal);
    if (a) ctx.drawImage(a, x, y, lw, lh);
    if (rutas[1]) {
      const b = tenido(rutas[1], colores.logoAcento);
      if (b) ctx.drawImage(b, x, y, lw, lh);
    }
  }

  // Texto: el tamaño baja de a 4% hasta que versículo + cita caben en el bloque
  const bt = diseno.bloqueTexto;
  const bc = diseno.bloqueCita;
  const bw = (W * bt.ancho) / 100;
  const bh = (H * bt.alto) / 100;
  const izq = (W * bt.x) / 100 - desplazamientoX(bt.anclaX, bw);
  const arriba = (H * bt.y) / 100 - desplazamientoY(bt.anclaY, bh);

  const citaTxt = [estado.cita, estado.version].map((t) => (t || '').trim()).filter(Boolean).join(' ');
  const texto = (estado.texto || '').trim();
  const cfs = (W * bc.tamano) / 100;
  const cita = `600 ${cfs}px "Outfit", sans-serif`;

  let fs = (W * bt.tamano) / 100;
  let lineas: string[] = [];
  let lh = 0, sep = 0, altoTotal = 0;
  for (let k = 0; k < 80; k++) {
    ctx.font = `700 ${fs}px "Distrito Sans", "Outfit", sans-serif`;
    lineas = texto ? envolver(ctx, texto, bw) : [];
    const masAncha = Math.max(0, ...lineas.map((l) => ctx.measureText(l).width));
    lh = fs * bt.interlineado;
    sep = lineas.length && citaTxt ? fs * bc.separacion : 0;
    altoTotal = lineas.length * lh + (citaTxt ? sep + cfs * 1.2 : 0);
    if ((altoTotal <= bh && masAncha <= bw) || fs < W * 0.01) break;
    fs *= 0.96;
  }

  let y = arriba + (bh - altoTotal) * (bt.alineacionVertical === 'centro' ? 0.5 : bt.alineacionVertical === 'abajo' ? 1 : 0);
  const xT = izq + desplazamientoX(bt.alineacion, bw);
  ctx.textAlign = bt.alineacion === 'centro' ? 'center' : bt.alineacion === 'derecha' ? 'right' : 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = colores.colorTexto;
  ctx.font = `700 ${fs}px "Distrito Sans", "Outfit", sans-serif`;
  lineas.forEach((l, i) => ctx.fillText(l, xT, y + i * lh + fs * 0.92));

  if (citaTxt) {
    y += lineas.length * lh + sep;
    ctx.fillStyle = colores.colorCita;
    ctx.font = cita;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${cfs * 0.02}px`;
    ctx.fillText(citaTxt, xT, y + cfs * 0.95);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }
}
