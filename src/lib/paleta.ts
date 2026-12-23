// Paleta oficial del Distrito Occidente (03-Colores/paleta-colores.txt del branding kit)

export const institucionales = [
  { nombre: 'Azul Occidente', hex: '#20335F' },
  { nombre: 'Oro', hex: '#DFAC44' },
  { nombre: 'Blanco', hex: '#FFFFFF' },
];

// Tonos de claro (1) a oscuro (6). El tono 4 es el color "puro" de los elementos.
export const familias = [
  { nombre: 'Oliva agave', tonos: ['#DFDED0', '#BFBEA0', '#9F9E71', '#7F7D42', '#5F5E32', '#403E21'] },
  { nombre: 'Azul costa', tonos: ['#D8E0E8', '#B1C2D2', '#8AA3BB', '#6384A4', '#4A637B', '#324252'] },
  { nombre: 'Cobalto talavera', tonos: ['#C7D9F0', '#90B2E1', '#588CD2', '#2066C3', '#184C92', '#103362'] },
  { nombre: 'Rojo maraca', tonos: ['#F3C7C6', '#E78E8E', '#DB5656', '#CF1E1D', '#9B1616', '#680F0E'] },
  { nombre: 'Terracota', tonos: ['#EBD2C3', '#D8A686', '#C4794A', '#B04C0E', '#84390A', '#582607'] },
  { nombre: 'Cempasúchil', tonos: ['#F5E5C9', '#ECCB92', '#E2B15C', '#D89726', '#A2711C', '#6C4C13'] },
  { nombre: 'Rosa mexicano', tonos: ['#F3CEE8', '#E79ED1', '#DB6DBA', '#CF3CA3', '#9B2D7A', '#681E52'] },
  { nombre: 'Verde jade', tonos: ['#C7F0E2', '#90E1C4', '#58D2A7', '#20C38A', '#189268', '#106245'] },
];

// Colores vivos que funcionan bien como elementos gráficos
export const elementos = [
  '#D89726', '#20C38A', '#E78E8E', '#2066C3', '#CF3CA3', '#CF1E1D', '#B04C0E', '#DFAC44',
  '#58D2A7', '#588CD2', '#DB6DBA', '#6384A4', '#7F7D42', '#ECCB92', '#90E1C4', '#F3CEE8',
];

// Fondos sugeridos para la opción aleatoria (el azul se repite para que salga más seguido)
export const fondos = [
  '#20335F', '#20335F', '#20335F', '#103362', '#324252', '#184C92', '#106245', '#681E52',
  '#582607', '#403E21', '#6C4C13', '#9B1616', '#F5E5C9', '#FFFFFF', '#DFDED0', '#C7F0E2', '#F3CEE8',
];

export const todos = [
  ...institucionales.map((c) => c.hex),
  ...familias.flatMap((f) => f.tonos),
];

/** Nombre legible de un color de la paleta ("Terracota 4"); si no está en la paleta, devuelve el hex. */
export function nombreDeColor(hex: string): string {
  hex = (hex || '').toUpperCase();
  for (const c of institucionales) if (c.hex === hex) return c.nombre;
  for (const f of familias) {
    const i = f.tonos.indexOf(hex);
    if (i >= 0) return `${f.nombre} ${i + 1}`;
  }
  return hex;
}
