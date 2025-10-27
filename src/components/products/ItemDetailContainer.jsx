import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { products } from '@/data/products'
import ItemDetail from './ItemDetail'

const getProductById = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(products.find(p => p.id === parseInt(id)))
    }, 1000)
  })
}

const ItemDetailContainer = () => {
  const { id } = useParams()
  const [item, setItem] = useState(null)

  useEffect(() => {
    getProductById(id).then(data => setItem(data))
  }, [id])

  return (
    <main className="container">
      {item ? <ItemDetail {...item} /> : <p>Cargando producto...</p>}
    </main>
  )
}

export default ItemDetailContainer
