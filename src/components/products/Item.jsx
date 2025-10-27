import React from 'react'
import { Link } from 'react-router-dom'

const Item = ({ id, nombre, precio, imagen }) => {
  return (
    <div className="card">
      <img src={imagen} alt={nombre} width="100%" />
      <h3>{nombre}</h3>
      <p>Precio: ${precio}</p>
      <Link to={`/item/${id}`}>
        <button>Ver detalle</button>
      </Link>
    </div>
  )
}

export default Item
