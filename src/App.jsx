import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from '@/components/layout/NavBar'
import ItemListContainer from '@/components/products/ItemListContainer'
import ItemDetailContainer from '@/components/products/ItemDetailContainer'

const App = () => {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<ItemListContainer greeting="Bienvenido a Mi Tienda React" />} />
        <Route path="/categoria/:categoriaId" element={<ItemListContainer />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="*" element={<h2 style={{ textAlign: 'center' }}>404 - Página no encontrada</h2>} />
      </Routes>
    </>
  )
}

export default App
