import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './estilos/Navidad.css'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import './index.css'
import './App.css'

import Inicio from './pages/inicio.jsx'
import Carrusel from './pages/Carrusel.jsx'
import Galeria from './pages/Galeria.jsx'
import Interactivo from './pages/Interactivo.jsx'
import Tradiciones from './pages/Tradiciones.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/carrusel" element={<Carrusel />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/interactivo" element={<Interactivo />} />
        <Route path="/tradiciones" element={<Tradiciones />} />
        <Route path="*" element={<h1>Pagina no encontrada</h1>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)