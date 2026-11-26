import React from 'react'

//el aviso y las funciones que le pasa el padre
export const AvisoCard = ({aviso, compartir, duenoEncontrado}) => {
  return (
    <article className="aviso" data-id={aviso.id}>
      <figure>
<img src={aviso.foto || "img/perro5.jpg"} alt="Foto de ejemplo" width="240" height="160" />        <figcaption>Foto</figcaption>
      </figure>
      <div>
        <h3>Mascota encontrada en {aviso.zona}</h3>
        <p><strong>Especie:</strong> {aviso.especie} — <strong>Tamaño:</strong> {aviso.tamano}</p>
        <p><strong>Fecha encontrada:</strong> {aviso.fecha}</p>
        <p>{aviso.descripcion}</p>
        <p><strong>Contacto:</strong> {aviso.contacto}</p>
        <p>
          <a href="#" data-action="compartir" onClick={() => compartir(aviso)}>Compartir</a> |
          <a href="#" data-action="dueno-encontrado" onClick={() => duenoEncontrado(aviso)}>Dueño encontrado</a>
        </p>
      </div>
    </article>
  )
}
