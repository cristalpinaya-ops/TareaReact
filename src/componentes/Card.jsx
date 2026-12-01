function Card({ titulo, descripcion, badge, imagenUrl }) {
  return (
    <div className="navidad-card">
      {imagenUrl && (
        <img src={imagenUrl} alt={titulo} className="navidad-card__img" />
      )}
      <div className="navidad-card__body">
        {badge && <span className="navidad-badge">{badge}</span>}
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </div>
  )
}

export default Card