import React from 'react'
import { useFavorites } from '../context/FavoritesContext'
import CatalogPage from '../pages/CatalogPage'

export const FavoritosPage: React.FC = () => {
  const { favorites } = useFavorites()
  return <CatalogPage items={favorites} title={`Favoritos (${favorites.length})`} />
}