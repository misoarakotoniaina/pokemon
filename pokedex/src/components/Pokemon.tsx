import type { PokemonData } from '@/types/pokemon'

interface PokemonProps extends PokemonData {
  onSelect?: (id: number) => void
}

export default function Pokemon({ id, name, image, description, onSelect }: PokemonProps) {
  return (
    <div
      className="card card-clickable"
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onSelect?.(id)
      }}
    >
      <span className="card-number">#{id.toString().padStart(3, '0')}</span>
      <img src={image} alt={name} className="card-image" loading="lazy" />
      <h3 className="card-title">{name}</h3>
      <p className="card-desc">{description}</p>
    </div>
  )
}
