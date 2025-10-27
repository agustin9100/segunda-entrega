import React from 'react'
import ItemCount from './ItemCount'

const ItemDetail = ({ nombre, descripcion, precio, imagen }) => {
  return (
    <div className="card" style={{ maxWidth: '400px', margin: 'auto' }}>
      <img src={imagen} alt={nombre} width="100%" />
      <h2>{nombre}</h2>
      <p>{descripcion}</p>
      <p><strong>Precio:</strong> ${precio}</p>
      <ItemCount stock={10} initial={1} />
    </div>
  )
}

export default ItemDetail
