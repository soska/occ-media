import type { CSSProperties } from 'react';
import { BASE_ASSETS } from '../datos/recursos';

interface Props {
  /** Ruta dentro de public/assets, por ejemplo "elementos/flor-a.png" */
  ruta: string;
  color: string;
  className?: string;
  style?: CSSProperties;
}

/** Pinta una máscara PNG blanca del color pedido (así se recolorean los elementos en pantalla). */
export default function Mascara({ ruta, color, className, style }: Props) {
  const mascara = `url(${BASE_ASSETS}${ruta}) center / contain no-repeat`;
  return <i className={className} style={{ display: 'block', background: color, mask: mascara, WebkitMask: mascara, ...style }} />;
}
