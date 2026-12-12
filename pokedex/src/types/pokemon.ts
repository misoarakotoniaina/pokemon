export interface PokemonData {
  id: number
  name: string
  image: string
  description: string
}

export interface PokeApiListItem {
  name: string
  url: string
}

export interface PokeApiListResponse {
  results: PokeApiListItem[]
}