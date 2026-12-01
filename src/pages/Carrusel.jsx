import Navbar from '../componentes/Navbar'
import RedesSociales from '../componentes/RedesSociales'

function Carrusel() {
  return (
    <div className="app-shell">
      <header className="seccion-titulos">
        <h1> Portal Navideño en React </h1>
        <p className="subtitulo">Carrusel navideño </p>
      </header>

      <Navbar />

      <main className="fila-principal">
        <section className="seccion-contenido">
          <h2>Postales Navideñas</h2>
          <div
            id="carouselNavidad"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselNavidad"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselNavidad"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselNavidad"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>

            <div className="carousel-inner rounded">
              <div className="carousel-item active">
                <img
                  src="img1.jpg"
                  className="d-block w-100 carrusel-img"
                  alt="Adornos dorados"
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                  <h5>Luces y Brillo</h5>
                  <p>Decoraciones cálidas que iluminan la Nochebuena.</p>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="img2.jpg"
                  className="d-block w-100 carrusel-img"
                  alt="Esferas navideñas"
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                  <h5>Colores de Temporada</h5>
                  <p>Rojo, verde y dorado en cada rincón del hogar.</p>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="img3.jpg"
                  className="d-block w-100 carrusel-img"
                  alt="Regalos navideños"
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                  <h5>Regalos con Cariño</h5>
                  <p>Pequeños detalles que fortalecen los lazos familiares.</p>
                </div>
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselNavidad"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Anterior</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselNavidad"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Siguiente</span>
            </button>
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

export default Carrusel