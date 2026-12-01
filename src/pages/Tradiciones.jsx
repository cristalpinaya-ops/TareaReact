import Navbar from '../componentes/Navbar'
import RedesSociales from '../componentes/RedesSociales'

function Tradiciones() {
  return (
    <div className="app-shell">
      <header className="seccion-titulos">
        <h1> Portal Navideño en React </h1>
        <p className="subtitulo">Tradiciones y costumbres de Navidad</p>
      </header>

      <Navbar />

      <main className="fila-principal">
        <section className="seccion-contenido">
          <h2>Tradiciones Navideñas</h2>
          <p>
            Durante estas fiestas celebramos costumbres que llenan de calidez
            los hogares:
          </p>
          <ul className="tradiciones-lista">
            <li>
              <strong>Armado del pesebre y el árbol:</strong> Reunión familiar
              para decorar cada rincón con luces y adornos.
            </li>
            <li>
              <strong>Villancicos navideños:</strong> Música tradicional que
              acompaña la espera de la Nochebuena.
            </li>
            <li>
              <strong>Cena y brindis de medianoche:</strong> Compartir en familia
              agradeciendo por el año que culmina.
            </li>
          </ul>
        </section>

        <RedesSociales />
      </main>

      <footer className="seccion-footer">
        <p>Wara Cristal Pinaya Huaynoca</p>
      </footer>
    </div>
  )
}

export default Tradiciones