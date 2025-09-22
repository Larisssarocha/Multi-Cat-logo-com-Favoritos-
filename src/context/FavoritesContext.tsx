import React, { createContext, useContext, useEffect, useState } from 'react'
import type { DataItem } from '../interface/types'
import { makeUID } from '../interface/types'

type FavoritesContextType = {
  favorites: DataItem[]
  isFavorite: (item: DataItem) => boolean
  toggleFavorite: (item: DataItem) => void
  addFavorite: (item: DataItem) => void
  removeFavorite: (item: DataItem) => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

const STORAGE_KEY = 'meu-catalogo-favorites-v1'

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<DataItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      return JSON.parse(raw) as DataItem[]
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = (item: DataItem) => favorites.some(f => makeUID(f) === makeUID(item))

  const addFavorite = (item: DataItem) => {
    setFavorites(prev => {
      if (prev.some(f => makeUID(f) === makeUID(item))) return prev
      return [...prev, item]
    })
  }

  const removeFavorite = (item: DataItem) => {
    setFavorites(prev => prev.filter(f => makeUID(f) !== makeUID(item)))
  }

  const toggleFavorite = (item: DataItem) => {
    if (isFavorite(item)) removeFavorite(item)
    else addFavorite(item)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites deve ser usado dentro do FavoritesProvider')
  return ctx
}
