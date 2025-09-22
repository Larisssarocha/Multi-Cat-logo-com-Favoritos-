import React from 'react'
import data from '../data/dados.json'
import type { DataItem } from '../interface/types'
import CatalogPage from '../pages/CatalogPage'

export const PessoasPage: React.FC = () => {
  const items = (data.pessoas as any[]).map(p => ({ kind: 'pessoa', ...p })) as DataItem[]
  return <CatalogPage items={items} title="Pessoas" />
}