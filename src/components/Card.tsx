import React from 'react'
import type { DataItem } from '../interface/types'
import { useFavorites } from '../context/FavoritesContext'
import { makeUID } from '../interface/types'

interface CardProps {
  item: DataItem
}

const Card: React.FC<CardProps> = ({ item }) => {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(item)

  // Seleciona a imagem correta conforme o tipo
  const imageSrc =
    "imagem" in item
      ? item.imagem
      : "capa" in item
      ? item.capa
      : "foto" in item
      ? item.foto
      : undefined

  // Garantir que o TypeScript reconheça como string válida
  const validImage = typeof imageSrc === 'string' && imageSrc.length > 0 ? imageSrc : undefined

  // Seleciona o título/nome
  const title =
    "nome" in item
      ? item.nome
      : "titulo" in item
      ? item.titulo
      : "Sem título"

  return (
    <article className="border rounded p-4 shadow-sm flex flex-col gap-2">
      <header className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">{title}</h3>
        <button
          onClick={() => toggleFavorite(item)}
          title={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          {favorite ? '★' : '☆'}
        </button>
      </header>

      {/* Renderiza a imagem se existir */}
      {validImage && (
        <img
          src={validImage}
          alt={title}
          className="w-full h-40 object-cover rounded"
        />
      )}

      <div className="text-sm text-gray-700">
        {"especie" in item && <div>Espécie: {item.especie as string}</div>}
        {"autor" in item && <div>Autor: {item.autor as string}</div>}
        {"ano" in item && <div>Ano: {item.ano as number}</div>}
        {"profissao" in item && <div>Profissão: {item.profissao as string}</div>}
        {"idade" in item && <div>Idade: {item.idade as number}</div>}
        {"area" in item && <div>Área: {item.area as string}</div>}
      </div>

      <footer className="mt-auto text-xs text-gray-500">UID: {makeUID(item)}</footer>
    </article>
  )
}

export default Card