export interface Animal {
  id: string
  nome: string
  especie: string
  idade?: number
  descricao?: string
  foto?: string
}

export interface Livro {
  id: string
  titulo: string
  autor: string
  ano?: number
  sinopse?: string
  capa?: string
}

export interface Pessoa {
  id: string
  nome: string
  profissao?: string
  idade?: number
  avatar?: string
}

export type DataItem =
  | ({ kind: 'animal' } & Animal)
  | ({ kind: 'livro' } & Livro)
  | ({ kind: 'pessoa' } & Pessoa)

export function makeUID(item: DataItem) {
  return `${item.kind}:${item.id}`
}
