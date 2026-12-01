import Navbar from '../componentes/Navbar'
import RedesSociales from '../componentes/RedesSociales'

const fotos = [
  {
    id: 1,
    titulo: 'Árbol navideño',
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSADL9n8jamFl8u-7eCmoa5IUULVKgse3g-URTb3MRvOxQFNzf6E7DeHr2r&s=10',
  },
  {
    id: 2,
    titulo: 'Regalos',
    url: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    titulo: 'Galletas de jengibre',
    url: 'https://i.blogs.es/ddfbea/hombre_jengibre/1200_900.jpg',
  },
  {
    id: 4,
    titulo: 'Luces cálidas',
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLX6dFwqCCNQEbdLIh99Sjsa2zQ_E-KPF1Io_pxVrk0iV9cU4YiiBxYVQ&s=10',
  },
  {
    id: 5,
    titulo: 'Corona festiva',
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP34-m0Pdu4WJmt8PAMXMIJHn3QJ0nbVOIlU0B63f02g&s',
  },
  {
    id: 6,
    titulo: 'Noche de invierno',
    url: 'https://i.pinimg.com/736x/d5/d6/fd/d5d6fdcb47181d0c4cf549873e11ac3c.jpg',
  },
]

function Galeria() {
  return (
    <div className="app-shell">
      <header className="seccion-titulos">
        <h1> Portal Navideño en React </h1>
        <p className="subtitulo">Galería navideña </p>
      </header>

      <Navbar />

      <main className="fila-principal">
        <section className="seccion-contenido">
          <h2>Galería Navideña</h2>
          <div className="galeria-grid">
            {fotos.map((foto) => (
              <figure key={foto.id} className="galeria-item">
                <img src={foto.url} alt={foto.titulo} />
                <figcaption>{foto.titulo}</figcaption>
              </figure>
            ))}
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

export default Galeria