import React from 'react'

//la mascota y las funciones que le pasa el padre
export const MascotaCard = ({mascota, verPerfil, postular}) => {
  return (
    <article className="mascota" data-id={mascota.id}>
      <figure>
      <img src={mascota.foto || "img/perro5.jpg"} alt={`Foto de ${mascota.nombre}`} width="240" height="160" />        <figcaption>{mascota.nombre} — {mascota.edad} años</figcaption>
      </figure>
      <div>
        <h3>{mascota.nombre}</h3>
        <p><strong>Especie:</strong> {mascota.especie}</p>
        <p><strong>Edad:</strong> {mascota.edad} años</p>
        <p><strong>Tamaño:</strong> {mascota.tamano}</p>
        <p><strong>Color:</strong> {mascota.color}</p>
        <p><strong>Vacunas:</strong> {mascota.vacunas}</p>
        <p><strong>Esterilizado:</strong> {mascota.esterilizado}</p>
        <p>Historia: {mascota.historia}</p>
        <div className="botones">
          {/* cuando le paso un argumento en un onclick
          hay que pasarle una funcion que llame a esa otra funcion
          esto se llama declarar funcion anonima */}
          <button type="button" className="boton2" onClick={() => verPerfil(mascota)}>Ver perfil</button>
          <button type="button" className="boton1" onClick={() => postular(mascota.id)}>Postular para adoptar</button>
        </div>
      </div>
    </article>
  )
}
