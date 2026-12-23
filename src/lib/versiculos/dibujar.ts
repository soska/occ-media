import { RECURSOS } from '../../datos/recursos';
import * as paleta from '../paleta';
import { imagen, rutasElemento, rutasLogo, rutasPatron, RUTA_BANDERIN, tenido } from './imagenes';
import type { Elemento, Estado } from './tipos';
import { barajar, igual, rngDe } from './utiles';

// Ancho base de cada logo, como fracción del lado corto del diseño
const LOGO_ANCHO: Record<string, number> = {
  'occ-horizontal': 0.4,
  'occ-vertical': 0.3,
  occidente: 0.44,
  'distrito-occidente': 0.52,
  paloma: 0.17,
};

interface ElementoColocado {
  elem: Elemento;
  x: number;
  y: number;
  tam: number;
  giro: number;
  c1: string;
  c2: string | null;
  espejo: boolean;
}

/**
 * Calcula dónde va cada elemento gráfico. Cada elemento usa su propia secuencia aleatoria,
 * así el diseño es el mismo en todos los tamaños y no cambia al subir o bajar la cantidad.
 */
function planElementos(estado: Estado, s: number, W: number, H: number): ElementoColocado[] {
  const ids = estado.elementos.filter((id) => RECURSOS.elementos.some((e) => e.id === id));
  if (!ids.length || !estado.cantidad) return [];

  const rngBase = rngDe(estado.semilla * 7919 + 17);
  const orden = barajar(ids, rngBase);
  const colores = barajar(estado.coloresElementos.filter((c) => !igual(c, estado.fondo)), rngBase);
  if (!colores.length) colores.push(paleta.elementos.find((c) => !igual(c, estado.fondo))!);

  const inicio = rngBase();
  const plan: ElementoColocado[] = [];
  const perimetro = 2 * (W + H);
  let ci = 0;

  for (let i = 0; i < estado.cantidad; i++) {
    const rng = rngDe(estado.semilla * 104729 + i * 7907 + 3);
    const t = (inicio + i * 0.6180339887 + (rng() - 0.5) * 0.08) % 1;

    // Punto sobre el borde del lienzo y dirección hacia adentro
    let d = t * perimetro;
    let x: number, y: number, nx: number, ny: number;
    if (d < W) { x = d; y = 0; nx = 0; ny = 1; }
    else if ((d -= W) < H) { x = W; y = d; nx = -1; ny = 0; }
    else if ((d -= H) < W) { x = W - d; y = H; nx = 0; ny = -1; }
    else { d -= W; x = 0; y = H - d; nx = 1; ny = 0; }

    const tam = s * (0.36 + rng() * 0.42) * estado.escalaElementos;
    const hacia = s * (estado.adentro + (rng() - 0.5) * 0.16) + tam * 0.08;
    x += nx * hacia;
    y += ny * hacia;
    const giro = (rng() - 0.5) * Math.PI * 0.6 * estado.giro;

    const elem = RECURSOS.elementos.find((e) => e.id === orden[i % orden.length])!;
    const c1 = colores[ci++ % colores.length];
    let c2: string | null = null;
    if (elem.capas === 2) {
      c2 = elem.secundario === 'fijo' ? elem.colorFijo! : colores[ci++ % colores.length];
      if (igual(c2, c1)) c2 = colores[ci++ % colores.length];
    }
    plan.push({ elem, x, y, tam, giro, c1, c2, espejo: rng() < 0.5 });
  }
  return plan;
}

function dibujarElemento(ctx: CanvasRenderingContext2D, p: ElementoColocado) {
  const e = p.elem;
  const esc = p.tam / Math.max(e.w, e.h);
  const w = e.w * esc;
  const h = e.h * esc;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.giro);
  if (p.espejo) ctx.scale(-1, 1);
  const rutas = rutasElemento(e);
  const a = tenido(rutas[0], p.c1);
  if (a) ctx.drawImage(a, -w / 2, -h / 2, w, h);
  if (rutas[1] && p.c2) {
    const b = tenido(rutas[1], p.c2);
    if (b) ctx.drawImage(b, -w / 2, -h / 2, w, h);
  }
  ctx.restore();
}

/** Franja de patrón (arriba o abajo del diseño). */
function dibujarFranja(ctx: CanvasRenderingContext2D, estado: Estado, W: number, y: number, alto: number, arriba: boolean) {
  if (estado.patron === 'banderines') {
    const m = imagen(RUTA_BANDERIN);
    if (!m) return;
    const bh = alto;
    const bw = bh * (m.naturalWidth / m.naturalHeight);
    const sep = bw * 0.18;
    const n = Math.ceil(W / (bw + sep)) + 1;
    const total = n * (bw + sep) - sep;
    const x0 = (W - total) / 2;
    const colores = estado.coloresElementos.filter((c) => !igual(c, estado.fondo));
    const lista = colores.length ? colores : [estado.patronColor];
    const yc = y + bh * 0.04; // cordón
    ctx.save();
    ctx.strokeStyle = estado.patronColor2;
    ctx.lineWidth = Math.max(1, bh * 0.025);
    ctx.beginPath();
    ctx.moveTo(0, yc);
    ctx.lineTo(W, yc);
    ctx.stroke();
    for (let i = 0; i < n; i++) {
      const t = tenido(RUTA_BANDERIN, lista[i % lista.length]);
      if (t) ctx.drawImage(t, x0 + i * (bw + sep), y + bh * 0.04, bw, bh * 0.96);
    }
    ctx.restore();
    return;
  }

  const p = RECURSOS.patrones.find((q) => q.id === estado.patron);
  if (!p) return;
  const rutas = rutasPatron(p);
  const capas =
    p.capas === 0
      ? [imagen(rutas[0])]
      : rutas.map((r, i) => tenido(r, i === 0 ? estado.patronColor : estado.patronColor2));
  if (capas.some((c) => !c)) return;

  const tw = alto * (p.w / p.h);
  const n = Math.ceil(W / tw) + 1;
  const x0 = (W - n * tw) / 2;
  ctx.save();
  if (!arriba && p.id === 'guirnalda') {
    // La guirnalda cuelga: abajo se voltea para que apunte hacia arriba
    ctx.translate(0, y * 2 + alto);
    ctx.scale(1, -1);
  }
  for (let i = 0; i < n; i++) {
    for (const c of capas) ctx.drawImage(c!, x0 + i * tw - 0.5, y, tw + 1, alto);
  }
  ctx.restore();
}

/** Parte un texto en líneas que quepan en `ancho` píxeles. */
function envolver(ctx: CanvasRenderingContext2D, texto: string, ancho: number): string[] {
  const lineas: string[] = [];
  for (const parrafo of texto.split(/\n/)) {
    const palabras = parrafo.split(/\s+/).filter(Boolean);
    if (!palabras.length) { lineas.push(''); continue; }
    let linea = palabras[0];
    for (let i = 1; i < palabras.length; i++) {
      const prueba = `${linea} ${palabras[i]}`;
      if (ctx.measureText(prueba).width <= ancho) linea = prueba;
      else { lineas.push(linea); linea = palabras[i]; }
    }
    lineas.push(linea);
  }
  return lineas;
}

/**
 * Pinta el diseño completo en un canvas de W×H.
 * Todo se mide relativo a s = min(W, H) para que se vea igual en todos los formatos.
 * Orden: fondo → elementos → patrón → logo → texto.
 */
export function dibujar(estado: Estado, canvas: HTMLCanvasElement, W: number, H: number) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const s = Math.min(W, H);
  const alargado = H / W > 1.5; // historias: zonas seguras arriba y abajo

  ctx.fillStyle = estado.fondo;
  ctx.fillRect(0, 0, W, H);

  const hayPatron = estado.patron !== 'ninguno';
  const altoP = s * estado.altoPatron;
  const patArriba = hayPatron && (estado.patronPos === 'arriba' || estado.patronPos === 'ambos');
  const patAbajo = hayPatron && (estado.patronPos === 'abajo' || estado.patronPos === 'ambos');

  // Elementos
  ctx.globalAlpha = estado.opacidad;
  for (const p of planElementos(estado, s, W, H)) dibujarElemento(ctx, p);
  ctx.globalAlpha = 1;

  // Patrón
  if (patArriba) dibujarFranja(ctx, estado, W, 0, altoP, true);
  if (patAbajo) dibujarFranja(ctx, estado, W, H - altoP, altoP, false);

  // Logo (esquina inferior izquierda)
  const margen = s * 0.08;
  const seguroAbajo = alargado ? H * 0.12 : s * 0.09;
  const seguroArriba = alargado ? H * 0.13 : s * 0.11;
  let logoArriba = H - (patAbajo ? altoP : 0) - seguroAbajo;
  const logo = RECURSOS.logos.find((l) => l.id === estado.logo) ?? RECURSOS.logos[0];
  if (estado.logoVisible && logo) {
    const lw = s * (LOGO_ANCHO[logo.id] || 0.4) * estado.escalaLogo;
    const lh = lw * (logo.h / logo.w);
    const ly = H - (patAbajo ? altoP + s * 0.05 : 0) - seguroAbajo - lh;
    const rutas = rutasLogo(logo);
    const a = tenido(rutas[0], estado.logoPrincipal);
    if (a) ctx.drawImage(a, margen, ly, lw, lh);
    if (rutas[1]) {
      const b = tenido(rutas[1], estado.logoAcento);
      if (b) ctx.drawImage(b, margen, ly, lw, lh);
    }
    logoArriba = ly;
  }

  // Texto: el tamaño baja de a 4% hasta que el bloque cabe entre el margen superior y el logo
  const anchoCaja = Math.min(W - 2 * s * 0.13, s * 1.25);
  const x0 = (W - anchoCaja) / 2;
  const arriba = (patArriba ? altoP + s * 0.04 : 0) + seguroArriba;
  const abajo = logoArriba - s * 0.05;
  const altoDisp = Math.max(abajo - arriba, s * 0.2);
  const citaTxt = [estado.cita, estado.version].map((t) => (t || '').trim()).filter(Boolean).join(' ');
  const texto = (estado.texto || '').trim();

  const formaTexto = alargado ? 1.3 : W / H > 1.3 ? 1.15 : 1;
  let fs = s * 0.05 * formaTexto * estado.escalaTexto;
  let lineas: string[] = [];
  let lh = 0, cfs = 0, sep = 0, altoTotal = 0;
  for (let k = 0; k < 80; k++) {
    ctx.font = `700 ${fs}px "Distrito Sans", "Outfit", sans-serif`;
    lineas = texto ? envolver(ctx, texto, anchoCaja) : [];
    const masAncha = Math.max(0, ...lineas.map((l) => ctx.measureText(l).width));
    lh = fs * 1.13;
    cfs = Math.max(fs * 0.5, s * 0.022);
    sep = lineas.length && citaTxt ? fs * 0.75 : 0;
    altoTotal = lineas.length * lh + (citaTxt ? sep + cfs * 1.2 : 0);
    if ((altoTotal <= altoDisp && masAncha <= anchoCaja) || fs < s * 0.018) break;
    fs *= 0.96;
  }

  let y = arriba + (altoDisp - altoTotal) * estado.posTexto;
  const alin = estado.alineacion;
  const xT = alin === 'centro' ? W / 2 : alin === 'derecha' ? x0 + anchoCaja : x0;
  ctx.textAlign = alin === 'centro' ? 'center' : alin === 'derecha' ? 'right' : 'left';
  ctx.textBaseline = 'alphabetic';
  if (estado.sombra) {
    ctx.shadowColor = 'rgba(0,0,0,.45)';
    ctx.shadowBlur = s * 0.025;
    ctx.shadowOffsetY = s * 0.004;
  }
  ctx.fillStyle = estado.colorTexto;
  ctx.font = `700 ${fs}px "Distrito Sans", "Outfit", sans-serif`;
  lineas.forEach((l, i) => ctx.fillText(l, xT, y + i * lh + fs * 0.92));

  if (citaTxt) {
    y += lineas.length * lh + sep;
    ctx.fillStyle = estado.colorCita;
    ctx.font = `600 ${cfs}px "Outfit", sans-serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${cfs * 0.02}px`;
    ctx.fillText(citaTxt, xT, y + cfs * 0.95);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }
  ctx.shadowColor = 'transparent';
}
