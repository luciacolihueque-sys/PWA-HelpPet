import React, { useState } from 'react'
import "../css/style.css"

const Perdidas = () => {
  // Los datos son los mismos de perdidas.js -Estado con los avisos: al agregar uno nuevo se vuelve a renderizar
  const [avisos, setAvisos] = useState([
    {
      nombre: "Luna",
      especie: "gato",
      color: "Gris",
      tamano: "pequeno",
      zona: "Barrio Centro",
      fecha: "2025-10-28",
      contacto: "mail@ejemplo.com",
      recompensa: ""
    },
    {
      nombre: "Max",
      especie: "perro",
      color: "Marrón y blanco",
      tamano: "mediano",
      zona: "Barrio Norte",
      fecha: "2025-10-30",
      contacto: "mail2@ejemplo.com",
      recompensa: "$50000"
    },
    {
      nombre: "",
      especie: "otro",
      color: "Blanco",
      tamano: "pequeno",
      zona: "Barrio Sur",
      fecha: "2025-11-01",
      contacto: "mail3@ejemplo.com",
      recompensa: ""
    }
  ])

  // estructura de UseState [elNombreDelEstado, elNombreDeLaFuncionQueActualizaElEstado]
  const [foto, setFoto] = useState("")
  const [nombre, setNombre] = useState("")
  const [especie, setEspecie] = useState("")
  const [raza, setRaza] = useState("")
  const [color, setColor] = useState("")
  const [tamano, setTamano] = useState("")
  const [zona, setZona] = useState("")
  const [fecha, setFecha] = useState("")
  const [contacto, setContacto] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [recompensa, setRecompensa] = useState("")

  //la foto, la zona y el contacto son obligatorios en el HTML
  const avisoValido = (aviso) => {
    if (!aviso.foto || !aviso.zona || !aviso.contacto) {
      return false
    }
    return true
  }

  const publicarAviso = () => {
    const nuevoAviso = {
      foto,
      nombre,
      especie,
      raza,
      color,
      tamano,
      zona,
      fecha,
      contacto,
      descripcion,
      recompensa
    }
    if (avisoValido(nuevoAviso)) {
      setAvisos([...avisos, nuevoAviso])
      console.log("aviso publicado: ", nuevoAviso)
      limpiarFormulario()
    } else {
      console.log("Faltan datos obligatorios")
    }
  }

  // (el input de la foto no se puede controlar con value: solo guardo lo que elige en el estado)
  const limpiarFormulario = () => {
    setFoto("")
    setNombre("")
    setEspecie("")
    setRaza("")
    setColor("")
    setTamano("")
    setZona("")
    setFecha("")
    setContacto("")
    setDescripcion("")
    setRecompensa("")
  }

  return (
    <main>

      {/* Formulario para reportar una mascota perdida */}
      <section id="reportar-mascota-perdida" className="seccion-oscura" aria-label="Formulario para reportar mascota perdida">
        <h2><span className="resaltado">Reportar</span> mascota perdida</h2>

        <form id="form-reportar-perdida" method="post" action="#" encType="multipart/form-data">
          <div>
            <label htmlFor="foto">Foto (obligatoria)</label>
            <input id="foto" name="foto" type="file" accept="image/*" required
              onChange={(e) => setFoto(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" type="text" placeholder="Ej. Luna"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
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
            <input id="raza" name="raza" type="text" placeholder="Ej. Mestizo, rubio, pelo corto"
              value={raza}
              onChange={(e) => setRaza(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="color">Color</label>
            <input id="color" name="color" type="text" placeholder="Ej. Marrón y blanco"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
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
            <label htmlFor="zona">Zona / Barrio donde se perdió</label>
            <input id="zona" name="zona" type="text" required placeholder="Ej. Barrio Centro, Ciudad"
              value={zona}
              onChange={(e) => setZona(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="fecha_perdida">Fecha de pérdida</label>
            <input id="fecha_perdida" name="fecha_perdida" type="date"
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
            <textarea id="descripcion" name="descripcion" rows="4" placeholder="Señales particulares, comportamientos, etc."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="recompensa">¿Hay recompensa?</label>
            <input id="recompensa" name="recompensa" type="text" placeholder="Opcional: monto o detalles"
              value={recompensa}
              onChange={(e) => setRecompensa(e.target.value)}
            />
          </div>

          <div className="botones">
            <button type="button" className="boton2" onClick={publicarAviso}>Publicar aviso</button>
            <button type="button" className="boton1" onClick={limpiarFormulario}>Cancelar</button>
          </div>
        </form>
      </section>

    </main>
  )
}

export default Perdidas
