import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const NavBar = () => {
  const tienda = import.meta.env.VITE_APP_NAME
  return (
    <header>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontWeight: 'bold', color: '#fff', fontSize: '1.2rem' }}>{tienda}</Link>
        <div>
          <NavLink to="/categoria/ropa">Ropa</NavLink>
          <NavLink to="/categoria/accesorios">Accesorios</NavLink>
        </div>
      </nav>
    </header>
  )
}

export default NavBar
