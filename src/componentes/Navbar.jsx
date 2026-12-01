import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="seccion-menu" aria-label="Menú principal">
      <Link className={pathname === '/' ? 'activo' : ''} to="/">
        Inicio
      </Link>
      <Link className={pathname === '/carrusel' ? 'activo' : ''} to="/carrusel">
        Carrusel
      </Link>
      <Link className={pathname === '/galeria' ? 'activo' : ''} to="/galeria">
        Galería
      </Link>
      <Link className={pathname === '/interactivo' ? 'activo' : ''} to="/interactivo">
        Interactivo
      </Link>
      <Link className={pathname === '/tradiciones' ? 'activo' : ''} to="/tradiciones">
        Tradiciones
      </Link>
    </nav>
  )
}

export default Navbar