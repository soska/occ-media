import { Route, Routes } from 'react-router-dom';
import Aviva26 from './paginas/Aviva26';
import Portada from './paginas/Portada';
import Versiculos from './paginas/Versiculos';

// Para agregar una herramienta nueva: crea su página en src/paginas/,
// agrega aquí su ruta y su enlace en componentes/Barra.tsx y paginas/Portada.tsx.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portada />} />
      <Route path="/versiculos" element={<Versiculos />} />
      <Route path="/aviva26" element={<Aviva26 />} />
      <Route path="*" element={<Portada />} />
    </Routes>
  );
}
