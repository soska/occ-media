import { Link, NavLink } from 'react-router-dom';
import { BASE_ASSETS } from '../datos/recursos';

const enlace = ({ isActive }: { isActive: boolean }) =>
  `no-underline hover:opacity-100 hover:underline underline-offset-4 ${isActive ? 'opacity-100 underline' : 'opacity-80'}`;

export default function Barra({ titulo = 'Herramientas de diseño' }: { titulo?: string }) {
  return (
    <header className="flex items-center gap-4 bg-azul px-6 py-3 text-white">
      <Link to="/">
        <img src={`${BASE_ASSETS}logos/occ-horizontal-a.png`} alt="OCC." className="block h-[34px]" />
      </Link>
      <span className="font-titulo text-lg tracking-[.01em]">{titulo}</span>
      <nav className="ml-auto flex gap-[18px] text-[15px] max-[860px]:hidden">
        <NavLink to="/" end className={enlace}>Inicio</NavLink>
        <NavLink to="/versiculos" className={enlace}>Versículos</NavLink>
        <NavLink to="/aviva26" className={enlace}>Aviva 26</NavLink>
      </nav>
    </header>
  );
}
