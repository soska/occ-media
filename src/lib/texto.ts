// Utilidades de texto para dibujar en canvas

/** Parte un texto en líneas que quepan en `ancho` píxeles. */
export function envolver(ctx: CanvasRenderingContext2D, texto: string, ancho: number): string[] {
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
