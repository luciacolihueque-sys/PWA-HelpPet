import React from 'react'
export const Navbar = ({cambiarPagina}) => {
  return (
    <header className="header">
      <div className="header-contenido">
        <div className="header-brand">
          <img src="img/logo.png" alt="Logo" className="header-logo-img" />
          {/* cuando le paso un argumento en un onclick
          hay que pasarle una funcion que llame a esa otra funcion
          esto se llama declarar funcion anonima */}
          <a href="#" className="header-logo" onClick={() => cambiarPagina("inicio")}>Helppet</a>
        </div>
        <nav className="header-nav">
          <a href="#" onClick={() => cambiarPagina("perdidas")}>Perdidas</a>
          <a href="#" onClick={() => cambiarPagina("encontradas")}>Encontradas</a>
          <a href="#" onClick={() => cambiarPagina("adopcion")}>Adopción</a>
        </nav>
      </div>
    </header>
  )
}
