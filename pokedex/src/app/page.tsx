'use client'

import { useEffect, useState } from 'react'
import Pokemon from '@/components/Pokemon'
import type { PokemonData, PokeApiListResponse } from '@/types/pokemon'

const TOTAL = 100

export default function Home() {
  const [pokemons, setPokemons] = useState<PokemonData[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [search, setSearch] = useState<string>('')
  const [selectedId, setSelectedId] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadAll() {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${TOTAL}`)

        if (!res.ok) {
          throw new Error(`Erreur API : ${res.status}`)
        }

        const data: PokeApiListResponse = await res.json()

        const formattedList: PokemonData[] = data.results.map((p, index) => {
          const id = index + 1
          return {
            id,
            name: p.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
            description: `Pokémon #${id.toString().padStart(3, '0')}`,
          }
        })

        if (!cancelled) {
          setPokemons(formattedList)
          setLoading(false)
        }
      } catch (err) {
        console.error('Erreur lors du chargement :', err)
      }
    }

    loadAll()
    return () => {
      cancelled = true
    }
  }, [])

  const query = search.trim().toLowerCase().replace('#', '')

  const filtered = pokemons.filter(
    (p) => p.name.toLowerCase().includes(query) || String(p.id).includes(query)
  )

  const selected = pokemons.find((p) => p.id === selectedId) ?? null

  return (
    <div className="pokedex">
      <header className="entete-pokedex">
        <div className="lens" />
        <div>
          <h1>
            POKÉ<span>DEX</span>
          </h1>
          <p className="sub">Génération I · #001 à #100</p>
        </div>
      </header>

      {selected ? (
        <div className="detail">
          <button className="back-btn" onClick={() => setSelectedId(null)}>
            ← Retour à la liste
          </button>
          <span className="detail-number">
            #{selected.id.toString().padStart(3, '0')}
          </span>
          <img src={selected.image} alt={selected.name} className="detail-image" />
          <h2 className="detail-name">{selected.name}</h2>
        </div>
      ) : (
        <>
          <input
            type="search"
            className="search-bar"
            placeholder="Rechercher par nom ou numéro…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <p className="statut">
            {loading
              ? 'Chargement des données…'
              : query
                ? `${filtered.length} résultat(s)`
                : `${TOTAL} Pokémon chargés ✓`}
          </p>

          <div className="grid">
            {filtered.map((p) => (
              <Pokemon key={p.id} {...p} onSelect={setSelectedId} />
            ))}
          </div>

          {!loading && filtered.length === 0 && (
            <p className="statut">Aucun Pokémon trouvé.</p>
          )}
        </>
      )}
    </div>
  )
}