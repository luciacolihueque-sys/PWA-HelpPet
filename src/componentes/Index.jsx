import "../css/style.css"

export const Index = ({cambiarPagina}) => {
  let pasos = [
    {
      titulo: "Paso 1: Subí una foto y zona",
      imagen: "/img/pasouno.png",
      alt: "Subir foto",
      descripcion: "Contanos con qué nombre podemos identificarla, zona donde se perdió y una foto clara. Nosotros armamos el resto del aviso."
    },
    {
      titulo: "Paso 2: Ayudanos a identificarla",
      imagen: "/img/pasodos.png",
      alt: "Identificar mascota",
      descripcion: "Contanos sobre su especie, tamaño, etc."
    },
    {
      titulo: "Paso 3: Revisá y cargá sus datos",
      imagen: "/img/pasotres.png",
      alt: "Cargar datos",
      descripcion: "Revisá que todos sus datos son correctos, cargalo y nosotros te ayudamos con su difusión."
    }
  ]

  // dato: cuando retorno con () estoy devolviendo un nodo (y nodo es html)

  return (
    <main>

      <section id="inicio" className="seccion-clara">
        <h2><span className="resaltado">¡Bienvenidos!</span></h2>
        <p>En nuestra comunidad podrás conectar personas y mascotas con amor, empatía y responsabilidad.</p>
        <p>Adoptá, ayudá, o encontrá a tu mejor amigo.</p>
        <img src="/img/mascota_uno.jpg" alt="Ilustración de mascota" width="150" height="300" />      </section>

      <section id="mascotas-perdidas" className="seccion-oscura">
        <h2>¿<span className="resaltado">Perdiste</span> a tu mascota?</h2>
        <p>Te ayudamos en 3 pasos</p>

        {
          pasos.map((paso) => (
            <div className="paso">
              <h3>{paso.titulo}</h3>
              <img src={paso.imagen} alt={paso.alt} />
              <p>{paso.descripcion}</p>
            </div>
          ))
        }

        <a href="#" className="boton2" onClick={() => cambiarPagina("perdidas")}>Reportar pérdida</a>
      </section>

      <section id="mascotas-encontradas" className="seccion-clara">
        <h2>¿<span className="resaltado">Encontraste</span> una mascota y te parece que tiene dueño?</h2>
        <p>Si lo reportás en nuestra comunidad podemos difundirlo; de esta manera podrás encontrar a su dueño más rápido.</p>
        <p>Sólo deberás cargar su foto, ciudad y tu correo para que se puedan comunicar con vos.</p>
        <a href="#" className="boton1" onClick={() => cambiarPagina("encontradas")}>Reportar</a>
      </section>

      <section id="mascotas-en-adopcion" className="seccion-oscura">
        <h2><span className="resaltado">¡Adoptá!</span> con responsabilidad y conciencia</h2>
        <p>¿Estás preparado para sumar un integrante a tu familia? Recordá que una mascota a veces puede vivir entre 14 a 18 años; si sos consciente de toda la responsabilidad que esto implica, nosotros te damos opciones para elegir a tu nueva compañía.</p>
        <a href="#" className="boton2" onClick={() => cambiarPagina("adopcion")}>Adoptar</a>
      </section>

      <section id="dar-en-adopcion" className="seccion-clara">
        <h2><span className="resaltado">Dar</span> en adopción</h2>
        <p>¿Crees que todos merecen segundas oportunidades? Te ayudamos a encontrar un hogar para que lo cuiden como lo harías vos.</p>
        <p>Cargá sus datos en nuestra web y nosotros lo difundimos.</p>
        {/* Cuando tengas la página para dar en adopción, poné acá su link */}
        <a href="#" className="boton1">Dar en adopción</a>
      </section>

      <section id="experiencias" className="seccion-oscura">
        <h2>Ellos ya tienen un hogar</h2>
        <p>Te demostramos con hechos que miles de mascotas ya tienen su hogar.</p>
      </section>

    </main>
  )
}
