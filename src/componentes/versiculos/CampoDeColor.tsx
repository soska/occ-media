import { nombreDeColor } from '../../lib/paleta';
import type { CampoColor } from '../../lib/versiculos/tipos';

interface Props {
  campo: CampoColor;
  etiqueta: string;
  hex: string;
  onAbrir: (campo: CampoColor, ancla: DOMRect) => void;
}

/** Muestra un color con su nombre; al hacer clic abre el selector. */
export default function CampoDeColor({ campo, etiqueta, hex, onAbrir }: Props) {
  return (
    <div
      data-campo-color
      title={`${nombreDeColor(hex)} · ${hex}`}
      onClick={(e) => onAbrir(campo, e.currentTarget.getBoundingClientRect())}
      className="flex cursor-pointer items-center gap-[9px] rounded-[10px] border border-borde bg-campo px-2 py-1.5 text-[13px] hover:border-[#b9c0d6]"
    >
      <span className="size-[26px] flex-none rounded-[7px] border border-black/15" style={{ background: hex }} />
      <span>{etiqueta}</span>
    </div>
  );
}
