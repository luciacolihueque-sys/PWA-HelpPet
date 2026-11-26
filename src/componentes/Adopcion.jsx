import React, { useState } from 'react'
import { MascotaCard } from "./MascotaCard"
import "../css/style.css"

const Adopcion = () => {
  // Los datos son los mismos de adopcion.js
  const mascotas = [
    {
      id: "adop-1",
      nombre: "Rocky",
      especie: "perro",
      edad: 2,
      tamano: "mediano",
      color: "marron",
      vacunas: "Al día",
      esterilizado: "Sí",
      historia: "Rescatado de la calle, sociable con otros perros, aprende rápido.",
      foto: "img/perrocinco.jpg"
    },
    {
      id: "adop-2",
      nombre: "Luna",
      especie: "gato",
      edad: 1,
      tamano: "pequeno",
      color: "gris",
      vacunas: "Al día",
      esterilizado: "Sí",
      historia: "Muy cariñosa, le encanta dormir en el sillón.",
      foto: "img/gatocinco.jpg",
    },
    {
      id: "adop-3",
      nombre: "Toby",
      especie: "perro",
      edad: 5,
      tamano: "grande",
      color: "negro",
      vacunas: "Al día",
      esterilizado: "No",
      historia: "Tranquilo y fiel, ideal para una familia con patio.",
      foto: "img/perrocuatro.jpg",
    },
    {
      id: "adop-4",
      nombre: "Mishi",
      especie: "gato",
      edad: 9,
      tamano: "pequeno",
      color: "atigrado",
      vacunas: "Pendiente",
      esterilizado: "Sí",
      historia: "Dormilona y independiente, busca un hogar tranquilo.",
      foto: "img/gatocuatro.jpg",
    },
    {
      id: "adop-5",
      nombre: "Nina",
      especie: "perro",
      edad: 0,
      tamano: "mediano",
      color: "blanco",
      vacunas: "Primera dosis",
      esterilizado: "No",
      historia: "Cachorra juguetona, nació en un refugio.",
      foto: "img/perrotres.jpg",
    }
  ]

  // estructura de UseState:[elNombreDelEstado, elNombreDeLaFuncionQueActualizaElEstado]
  const [filtroEspecie, setFiltroEspecie] = useState("")
  const [filtroEdad, setFiltroEdad] = useState("")
  const [filtroTamano, setFiltroTamano] = useState("")
  const [filtroColor, setFiltroColor] = useState("")
  const [mascotasFiltradas, setMascotasFiltradas] = useState(mascotas)

  // formulario de postulación (form-postulacion)
  const [mascotaId, setMascotaId] = useState("")
  const [nombre, setNombre] = useState("")
  const [edad, setEdad] = useState("")
  const [direccion, setDireccion] = useState("")
  const [contacto, setContacto] = useState("")
  const [otrasMascotas, setOtrasMascotas] = useState("")
  const [experiencia, setExperiencia] = useState("")
  const [postulaciones, setPostulaciones] = useState([])

  const categoriaEdad = (edadMascota) => {
    let categoria
    if (edadMascota <= 1) {
      categoria = "cachorro"
    } else if (edadMascota <= 3) {
      categoria = "joven"
    } else if (edadMascota < 8) {
      categoria = "adulto"
    } else {
      categoria = "senior"
    }
    return categoria
  }

  const coincide = (filtro, valor) => {
    return filtro === "" || filtro === valor
  }

  // filter y guardo el array nuevo en el estado
  const aplicarFiltros = () => {
    let resultado = mascotas.filter(mascota => coincide(filtroEspecie, mascota.especie) && coincide(filtroEdad, categoriaEdad(mascota.edad)) && coincide(filtroTamano, mascota.tamano) && coincide(filtroColor, mascota.color))
    setMascotasFiltradas(resultado)
  }

  const limpiarFiltros = () => {
    setFiltroEspecie("")
    setFiltroEdad("")
    setFiltroTamano("")
    setFiltroColor("")
    setMascotasFiltradas(mascotas)
  }

  const verPerfil = (mascota) => {
    console.log("ver perfil: ", mascota)
  }

  const postular = (idMascota) => {
    console.log("postular a: ", idMascota)
    setMascotaId(idMascota)
  }

  // El campo "Edad" del formulario pide mínimo 18
  const esMayorDeEdad = (edadPostulante) => edadPostulante >= 18

  const enviarPostulacion = () => {
    const postulante = {
      mascota_id: mascotaId,
      nombre,
      edad,
      direccion,
      contacto,
      otras_mascotas: otrasMascotas,
      experiencia
    }
    if (nombre && direccion && contacto && esMayorDeEdad(edad)) {
      setPostulaciones([...postulaciones, postulante])
      console.log("postulacion enviada: ", postulante)
      limpiarPostulacion()
    } else {
      console.log("Faltan datos o sos menor de 18")
    }
  }

  const limpiarPostulacion = () => {
    setMascotaId("")
    setNombre("")
    setEdad("")
    setDireccion("")
    setContacto("")
    setOtrasMascotas("")
    setExperiencia("")
  }

  return (
    <main>

      {/* Filtros */}
      <section id="filtros-adopcion" className="seccion-oscura" aria-label="Filtros de búsqueda">
        <h2>Filtros</h2>
        <form id="form-filtros" method="get" action="#">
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
            <label htmlFor="filtro-edad">Edad aproximada</label>
            <select id="filtro-edad" name="edad" value={filtroEdad} onChange={(e) => setFiltroEdad(e.target.value)}>
              <option value="">Cualquiera</option>
              <option value="cachorro">Cachorro (0-1 año)</option>
              <option value="joven">Joven (1-3 años)</option>
              <option value="adulto">Adulto (3-8 años)</option>
              <option value="senior">Senior (8+ años)</option>
            </select>
          </div>

          <div>
            <label htmlFor="filtro-tamano">Tamaño</label>
            <select id="filtro-tamano" name="tamano" value={filtroTamano} onChange={(e) => setFiltroTamano(e.target.value)}>
              <option value="">Todos</option>
              <option value="pequeno">Pequeño</option>
              <option value="mediano">Mediano</option>
              <option value="grande">Grande</option>
            </select>
          </div>

          <div>
            <label htmlFor="filtro-color">Color</label>
            <select id="filtro-color" name="color" value={filtroColor} onChange={(e) => setFiltroColor(e.target.value)}>
              <option value="">Todos</option>
              <option value="negro">Negro</option>
              <option value="blanco">Blanco</option>
              <option value="marron">Marrón</option>
              <option value="gris">Gris</option>
              <option value="dorado">Dorado</option>
              <option value="beige">Beige</option>
              <option value="canela">Canela</option>
              <option value="atigrado">Atigrado</option>
              <option value="bicolor">Bicolor</option>
              <option value="tricolor">Tricolor</option>
              <option value="carey">Carey</option>
              <option value="calico">Calicó</option>
            </select>
          </div>

          <div className="botones">
            <button type="button" className="boton2" onClick={aplicarFiltros}>Aplicar filtros</button>
            <button type="button" className="boton1" onClick={limpiarFiltros}>Limpiar</button>
          </div>
        </form>
      </section>

      {/* Listado */}
      <section id="listado-adopcion" className="seccion-clara" aria-label="Listado de mascotas en adopción">
        <h2>Listado</h2>
        <div id="listado">
          {mascotasFiltradas.map((mascota) => (
            <MascotaCard mascota={mascota} verPerfil={verPerfil} postular={postular} />
          ))}
        </div>
      </section>

      {/* Formulario de postulación */}
      <section id="postular" className="seccion-oscura" aria-label="Formulario de postulación">
        <h2>Postular para adoptar</h2>

        <form id="form-postulacion" method="post" action="/api/adopcion/postular">
          <input type="hidden" name="mascota_id" id="mascota_id" value={mascotaId} />

          <div>
            <label htmlFor="post-nombre">Nombre completo</label>
            <input id="post-nombre" name="nombre" type="text" required placeholder="Tu nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="post-edad">Edad</label>
            <input id="post-edad" name="edad" type="number" min="18" placeholder="Edad"
              value={edad}
              onChange={(e) => setEdad(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="post-direccion">Ciudad / Barrio</label>
            <input id="post-direccion" name="direccion" type="text" required placeholder="Ej. Barrio Centro, Ciudad"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="post-contacto">Teléfono o email</label>
            <input id="post-contacto" name="contacto" type="text" required placeholder="Ej. +54 9 11 1234 5678 o mail@ejemplo.com"
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="post-otras">¿Tenés otras mascotas?</label>
            <input id="post-otras" name="otras_mascotas" type="text" placeholder="Ej. 1 perro, 2 gatos"
              value={otrasMascotas}
              onChange={(e) => setOtrasMascotas(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="post-experiencia">Experiencia con mascotas</label>
            <textarea id="post-experiencia" name="experiencia" rows="4" placeholder="Contanos tu experiencia cuidando mascotas"
              value={experiencia}
              onChange={(e) => setExperiencia(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="post-acuerdo">
              <input type="checkbox" id="post-acuerdo" name="acuerdo" required />
              Acepto los términos y el proceso de adopción
            </label>
          </div>

          <div className="botones">
            <button type="button" className="boton2" onClick={enviarPostulacion}>Enviar postulación</button>
            <button type="button" className="boton1" onClick={limpiarPostulacion}>Limpiar</button>
          </div>
        </form>
      </section>

    </main>
  )
}

export default Adopcion
