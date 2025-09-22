import React from 'react'
import { NavLink } from 'react-router-dom'

const activeClass = 'underline font-semibold'

export const Navbar: React.FC = () => {
  return (
    <nav className="p-4 bg-gray-200 flex gap-4">
      <NavLink to="/animais" className={({isActive}) => isActive ? activeClass : ''}>Animais</NavLink>
      <NavLink to="/livros" className={({isActive}) => isActive ? activeClass : ''}>Livros</NavLink>
      <NavLink to="/pessoas" className={({isActive}) => isActive ? activeClass : ''}>Pessoas</NavLink>
      <NavLink to="/favoritos" className={({isActive}) => isActive ? activeClass : ''}>Favoritos</NavLink>
    </nav>
  )
}

export default Navbar