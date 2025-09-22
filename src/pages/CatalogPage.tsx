import React from 'react'
import Card from '../components/Card'
import type { DataItem } from '../interface/types'

type CatalogPageProps = {
  items: DataItem[]
  title: string
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ items, title }) => {
  return (
    <section className="p-4">
      <h2 className="text-2xl mb-4">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(item => (
          <Card key={`${item.kind}:${item.id}`} item={item} />
        ))}
      </div>
    </section>
  )
}

export default CatalogPage