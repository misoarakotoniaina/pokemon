import React from 'react'

export default function Pokemon({ id, name, image, description }) {
  return (
    <div className="card">
      <span className="card-number">#{id.toString().padStart(3, '0')}</span>
      <img src={image} alt={name} className="card-image" loading="lazy" />
      <h3 className="card-title">{name}</h3>
      <p className="card-desc">{description}</p>
    </div>
  )
}