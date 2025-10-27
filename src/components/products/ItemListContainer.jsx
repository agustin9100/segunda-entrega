import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { products } from '@/data/products'
import ItemList from './ItemList'

const getProducts = (categoriaId) => {
  return new Promise(resolve => {
    setTimeout(() => {
      if (categoriaId) {
        resolve(products.filter(p => p.categoria === categoriaId))
      } else {
        resolve(products)
      }
    }, 1000)
  })
}

const ItemListContainer = ({ greeting }) => {
  const [items, setItems] = useState([])
  const { categoriaId } = useParams()

  useEffect(() => {
    getProducts(categoriaId).then(data => setItems(data))
  }, [categoriaId])

  return (
    <main className="container">
      {greeting && <h2 style={{ gridColumn: '1/-1', textAlign: 'center' }}>{greeting}</h2>}
      <ItemList items={items} />
    </main>
  )
}

export default ItemListContainer
