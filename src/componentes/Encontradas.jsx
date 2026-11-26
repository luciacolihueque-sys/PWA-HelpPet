import React, { useState } from 'react'
import { AvisoCard } from "./AvisoCard"
import "../css/style.css"

const Encontradas = () => {
  // Los datos son los mismos de encontradas.js
  const datosAvisos = [
    {
      id: "ejemplo-1",
      zona: "Barrio Centro",
      especie: "perro",
      tamano: "mediano",
      fecha: "2025-10-28",
      descripcion: "Collar azul, parece tener dueño, muy amigable.",
      contacto: "mail@ejemplo.com",
      foto: "img/perrouno.jpg"
    },
    {
      id: "ejemplo-2",
      zona: "Barrio Norte",
      especie: "gato",
      tamano: "pequeno",
      fecha: "2025-10-30",
      descripcion: "Pelo gris, muy tímido.",
      contacto: "mail2@ejemplo.com",
      foto: "img/gatouno.jpg"
    },
    {
      id: "ejemplo-3",
      zona: "Barrio Oeste",
      especie: "perro",
      tamano: "grande",
      fecha: "2025-11-01",
      descripcion: "Collar rojo, sociable con personas.",
      contacto: "mail3@ejemplo.com",
      foto: "img/perrodos.jpg"
    }
  ]

  // Estados de los avisos (todos y los que se muestran)
  const [avisos, setAvisos] = useState(datosAvisos)
  const [avisosFiltrados, setAvisosFiltrados] = useState(datosAvisos)

  // Estados del formulario para reportar (form-encontrada)
  const [foto, setFoto] = useState("")
  const [especie, setEspecie] = useState("")
  const [raza, setRaza] = useState("")
  const [color, setColor] = useState("")
  const [tamano, setTamano] = useState("")
  const [zona, setZona] = useState("")
  const [fecha, setFecha] = useState("")
  const [contacto, setContacto] = useState("")
  const [descripcion, setDescripcion] = useState("")

  const [ciudad, setCiudad] = useState("")
  const [filtroEspecie, setFiltroEspecie] = useState("")
  const [desde, setDesde] = useState("")

  //la foto, la zona y el contacto son obligatorios en el HTML
  const reporteValido = (datos) => {
    if (!datos.foto || !datos.zona || !datos.contacto) {
      return false
    }
    return true
  }

  const publicarReporte = () => {
    const reporte = { foto, zona, contacto }
    if (reporteValido(reporte)) {
      const nuevoAviso = {
        id: `reporte-${avisos.length + 1}`,
        zona,
        especie,
        raza,
        color,
        tamano,
        fecha: fecha || "Sin fecha",
        descripcion: descripcion || "Sin descripción adicional",
        contacto
      }
      // nuevo array con lo que habia mas el aviso nuevo
      const nuevosAvisos = [...avisos, nuevoAviso]
      setAvisos(nuevosAvisos)
      setAvisosFiltrados(nuevosAvisos)
      console.log("reporte publicado: ", nuevoAviso)
      // una vez publicado, vuelvo los estados a string vacio
      limpiarReporte()
    } else {
      console.log("Faltan datos obligatorios")
    }
  }

  const limpiarReporte = () => {
    setFoto("")
    setEspecie("")
    setRaza("")
    setColor("")
    setTamano("")
    setZona("")
    setFecha("")
    setContacto("")
    setDescripcion("")
  }

  const coincide = (filtro, valor) => {
    return filtro === "" || filtro === valor
  }

  const desdeFecha = (fechaDesde, fechaAviso) => fechaDesde === "" ? true : fechaAviso >= fechaDesde

  const filtrar = () => {
    let resultado = avisos.filter(aviso => coincide(ciudad, aviso.zona) && coincide(filtroEspecie, aviso.especie) && desdeFecha(desde, aviso.fecha))
    setAvisosFiltrados(resultado)
  }

  const limpiarFiltros = () => {
    setCiudad("")
    setFiltroEspecie("")
    setDesde("")
    setAvisosFiltrados(avisos)
  }

  const compartir = (aviso) => {
    console.log(`Mascota encontrada en ${aviso.zona}. ${aviso.descripcion} Contacto: ${aviso.contacto}`)
  }

  const duenoEncontrado = (avisoSacar) => {
    console.log("dueño encontrado: ", avisoSacar)
    let nuevosAvisos = avisos.filter(aviso => aviso !== avisoSacar)
    console.log("nuevos avisos: ", nuevosAvisos)
    setAvisos(nuevosAvisos)
    setAvisosFiltrados(nuevosAvisos)
  }

  return (
    <main>

      {/* Formulario para reportar una mascota encontrada */}
      <section id="reportar-encontrada" className="seccion-oscura" aria-label="Formulario para reportar mascota encontrada">
        <h2><span className="resaltado">Reportar</span> mascota encontrada</h2>

        <form id="form-encontrada" method="post" action="#" encType="multipart/form-data">
          <div>
            <label htmlFor="foto">Foto (obligatoria)</label>
            <input id="foto" name="foto" type="file" accept="image/*" required
              onChange={(e) => setFoto(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="especie">Especie</label>
            <select id="especie" name="especie" value={especie} onChange={(e) => setEspecie(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              <option value="perro">Perro</option>
              <option value="gato">Gato</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div>
            <label htmlFor="raza">Raza / Descripción</label>
            <input id="raza" name="raza" type="text" placeholder="Ej. Mestizo, blanco, con collar rojo"
              value={raza}
              onChange={(e) => setRaza(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="color">Color</label>
            <select id="color" name="color" value={color} onChange={(e) => setColor(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              <option value="blanco">Blanco</option>
              <option value="negro">Negro</option>
              <option value="marron">Marrón</option>
              <option value="beige">Beige</option>
              <option value="gris">Gris</option>
              <option value="dorado">Dorado</option>
              <option value="crema">Crema</option>
              <option value="canela">Canela</option>
              <option value="atigrado">Atigrado</option>
              <option value="bicolor">Bicolor</option>
              <option value="tricolor">Tricolor</option>
            </select>
          </div>

          <div>
            <label htmlFor="tamano">Tamaño</label>
            <select id="tamano" name="tamano" value={tamano} onChange={(e) => setTamano(e.target.value)}>
              <option value="">-- Seleccionar --</option>
              <option value="pequeno">Pequeño</option>
              <option value="mediano">Mediano</option>
              <option value="grande">Grande</option>
            </select>
          </div>

          <div>
            <label htmlFor="zona">Zona / Barrio donde se encontró</label>
            <input id="zona" name="zona" type="text" required placeholder="Ej. Barrio Centro, Ciudad"
              value={zona}
              onChange={(e) => setZona(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="fecha_encontrada">Fecha en que se encontró</label>
            <input id="fecha_encontrada" name="fecha_encontrada" type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="contacto">Contacto (teléfono o email)</label>
            <input id="contacto" name="contacto" type="text" required placeholder="Ej. +54 9 11 1234 5678 o mail@ejemplo.com"
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="descripcion">Descripción adicional</label>
            <textarea id="descripcion" name="descripcion" rows="4" placeholder="Comportamiento, estado de salud, si tenía collar, etc."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>

          <div className="botones">
            <button type="button" className="boton2" onClick={publicarReporte}>Publicar reporte</button>
            <button type="button" className="boton1" onClick={limpiarReporte}>Limpiar</button>
          </div>
        </form>
      </section>

      {/* Listado de mascotas encontradas */}
      <section id="listado-encontradas" className="seccion-clara" aria-label="Listado de mascotas encontradas">
        <h2><span className="resaltado">Listado</span> de mascotas encontradas</h2>

        <form id="form-filtros" method="get" action="#">
          <div>
            <label htmlFor="filtro-ciudad">Ciudad / Zona</label>
            <input id="filtro-ciudad" name="ciudad" type="text" placeholder="Ej. Rosario"
              value={ciudad}
              onChange={(e) => setCiudad(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="filtro-especie">Especie</label>
            <select id="filtro-especie" name="especie" value={filtroEspecie} onChange={(e) => setFiltroEspecie(e.target.value)}>
              <option value="">Todas</option>
              <option value="perro">Perro</option>
              <option value="gato">Gato</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div>
            <label htmlFor="filtro-fecha">Desde fecha</label>
            <input id="filtro-fecha" name="desde" type="date"
              value={desde}
              onChange={(e) => setDesde(e.target.value)}
            />
          </div>

          <div className="botones">
            <button type="button" className="boton2" onClick={filtrar}>Filtrar</button>
            <button type="button" id="btn-limpiar-filtros" className="boton1" onClick={limpiarFiltros}>Limpiar filtros</button>
          </div>
        </form>

        <div id="listado">
          {avisosFiltrados.map((aviso) => (
            <AvisoCard aviso={aviso} compartir={compartir} duenoEncontrado={duenoEncontrado} />
          ))}
        </div>
      </section>

    </main>
  )
}

export default Encontradas
