import { useState } from 'react'
import Navbar from '../componentes/Navbar'
import RedesSociales from '../componentes/RedesSociales'

function Interactivo() {
  const [luces, setLuces] = useState(25)
  const [deseo, setDeseo] = useState('')
  const [deseos, setDeseos] = useState([
    'Paz, salud y unión para toda la familia',
    'Éxito en los estudios y nuevos proyectos',
  ])

  const manejarAgregar = (e) => {
    e.preventDefault()
    if (!deseo.trim()) return
    setDeseos([...deseos, deseo.trim()])
    setDeseo('')
  }

  return (
    <div className="app-shell">
      <header className="seccion-titulos">
        <h1> Portal Navideño en React </h1>
        <p className="subtitulo">Componente interactivo con estados</p>
      </header>

      <Navbar />

      <main className="fila-principal">
        <section className="seccion-contenido">
          <h2>Luces y Deseos Navideños</h2>
          <div className="estado-box">
            <p>
              Luces encendidas en el árbol: <strong>{luces}</strong>
            </p>
            <div className="botones-grupo">
              <button type="button" onClick={() => setLuces((n) => n + 1)}>
                + Encender luz
              </button>
              <button
                type="button"
                onClick={() => setLuces((n) => Math.max(0, n - 1))}
              >
                - Apagar luz
              </button>
              <button type="button" onClick={() => setLuces(0)}>
                Reiniciar
              </button>
            </div>

            <form onSubmit={manejarAgregar} className="deseos-form">
              <input
                type="text"
                placeholder="Escribe tu deseo de Navidad..."
                value={deseo}
                onChange={(e) => setDeseo(e.target.value)}
              />
              <button type="submit">Agregar deseo</button>
            </form>

            <ul className="lista-deseos">
              {deseos.map((item, index) => (
                <li key={index}>✨ {item}</li>
              ))}
            </ul>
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

export default Interactivo