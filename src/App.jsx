import { useState } from "react"
import { Navbar } from "./componentes/Navbar"
import { Footer } from "./componentes/Footer"
import { Index } from "./componentes/Index"
import Adopcion from "./componentes/Adopcion"
import Perdidas from "./componentes/Perdidas"
import Encontradas from "./componentes/Encontradas"

function App() {

  const [pagina, setPagina] = useState("inicio")

  const cambiarPagina = (nombrePagina) => {
    setPagina(nombrePagina)
  }

  return (
    <>
      <Navbar cambiarPagina={cambiarPagina} />

      {/* Operador &&: ejecuta la derecha solo si la izquierda es verdadera */}
      {pagina === "inicio" && <Index cambiarPagina={cambiarPagina} />}
      {pagina === "perdidas" && <Perdidas />}
      {pagina === "encontradas" && <Encontradas />}
      {pagina === "adopcion" && <Adopcion />}

      <Footer cambiarPagina={cambiarPagina} />
    </>
  )
}

export default App