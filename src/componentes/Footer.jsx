import React from 'react'

// aca se le pasa el padre (App)
export const Footer = ({cambiarPagina}) => {
  return (
    <footer>
      <div className="footer-contenido">
        <h4>Lucia Colihueque</h4>
        <p>Proyecto para Institutos Nuevos Aires</p>
        <img src="img/logoINA.png" alt="Logo de la institución" width="200" height="100" />
        <div className="footer-links">
          <a href="#" onClick={() => cambiarPagina("inicio")}>Inicio</a>
          <a href="#" onClick={() => cambiarPagina("perdidas")}>Mascotas perdidas</a>
          <a href="#" onClick={() => cambiarPagina("encontradas")}>Mascotas encontradas</a>
          <a href="#" onClick={() => cambiarPagina("adopcion")}>Mascotas en adopción</a>
          <a href="#dar-en-adopcion" onClick={() => cambiarPagina("inicio")}>Dar en adopción</a>
        </div>
      </div>
      <div className="mi_footer">
        <p>© 2026 | Segundo cuatrimestre</p>
      </div>
    </footer>
  )
}
