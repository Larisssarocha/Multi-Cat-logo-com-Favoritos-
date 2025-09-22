import React from 'react'
import data from '../data/dados.json'
import type { DataItem } from '../interface/types'
import CatalogPage from '../pages/CatalogPage'

export const LivrosPage: React.FC = () => {
  const items = (data.livros as any[]).map(l => ({ kind: 'livro', ...l })) as DataItem[]
  return <CatalogPage items={items} title="Livros" />
}