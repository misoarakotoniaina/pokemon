import { useEffect, useState } from 'react'
import Pokemon from './pokemon.jsx'
import './App.css'

const TOTAL = 100

function App() {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function loadAll() {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${TOTAL}`)
        const data = await res.json()

        const formattedList = data.results.map((p, index) => {
          const id = index + 1
          return {
            id,
            name: p.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
            description: `Pokémon #${id.toString().padStart(3, '0')}`
          }
        })

        if (!cancelled) {
          setPokemons(formattedList)
          setLoading(false)
        }
      } catch (err) {
        console.error("Erreur lors du chargement :", err)
      }
    }

    loadAll()
    return () => { cancelled = true }
  }, [])

  return (
    <div className="pokedex">
      <header className="entete-pokedex">
        <div className="lens" />
        <div>
          <h1>POKÉ<span>DEX</span></h1>
          <p className="sub">Génération I · #001 à #100</p>
        </div>
      </header>

      <p className="statut">
        {loading ? 'Chargement des données…' : `${TOTAL} Pokémon chargés ✓`}
      </p>

      <div>
        <div className="grid">
          {pokemons.map((p) => (
            <Pokemon
              key={p.id}
              id={p.id}
              name={p.name}
              image={p.image}
              description={p.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App