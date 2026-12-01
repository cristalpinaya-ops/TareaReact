import Navbar from '../componentes/Navbar'
import RedesSociales from '../componentes/RedesSociales'
import Card from '../componentes/Card'

function Inicio() {
  return (
    <div className="app-shell">
      <header className="seccion-titulos">
        <h1> Portal Navideño en React </h1>
        <p className="subtitulo">Bienvenida a la temporada más especial del año</p>
      </header>

      <Navbar />

      <main className="fila-principal">
        <section className="seccion-contenido">
          <h2>¡Bienvenidos a Nuestra Web Navideña!</h2>
          <p>
            Celebremos juntos la alegría, la unión familiar y el espíritu de paz
            que trae la Navidad.
          </p>

          <div className="cards-grid">
            <Card
              badge="Tradición"
              titulo="El Árbol y las Luces"
              descripcion="Encender el árbol ilumina el hogar de esperanza, alegría y buenos deseos para toda la familia."
              imagenUrl="https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80"
            />
            <Card
              badge="Compartir"
              titulo="Unión y Solidaridad"
              descripcion="La Navidad es el momento ideal para agradecer, compartir y regalar momentos inolvidables."
              imagenUrl="https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80"
            />
          </div>
        </section>

        <RedesSociales />
      </main>

      <footer className="seccion-footer">
        <p>Wara Cristal Pinaya Huaynoca</p>
      </footer>
    </div>
  )
}

export default Inicio