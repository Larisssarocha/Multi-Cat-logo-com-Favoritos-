import React from 'react'
import data from '../data/dados.json'
import type { DataItem } from '../interface/types'
import CatalogPage from '../pages/CatalogPage'

export const AnimaisPage: React.FC = () => {
  const items = (data.animais as any[]).map(a => ({ kind: 'animal', ...a })) as DataItem[]
  return <CatalogPage items={items} title="Animais" />
}