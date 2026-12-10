import { colorEscuderia } from '../colores.js'

// Recibe un piloto del padre y le avisa (onAlternarFavorito) cuando se pulsa la estrella.
export default function TarjetaPiloto({ piloto, esFavorito, onAlternarFavorito }) {
  return (
    <article className="tarjeta" style={{ '--color-equipo': colorEscuderia(piloto.escuderiaId) }}>
      <div className="tarjeta__pos">P{piloto.posicion}</div>
      <div className="tarjeta__cuerpo">
        <div className="tarjeta__dorsal">{piloto.dorsal}</div>
        <h3>{piloto.nombre}</h3>
        <p className="tarjeta__equipo">{piloto.escuderia}</p>
        <dl className="tarjeta__datos">
          <div><dt>Puntos</dt><dd>{piloto.puntos}</dd></div>
          <div><dt>Victorias</dt><dd>{piloto.victorias}</dd></div>
          <div><dt>País</dt><dd>{piloto.nacionalidad}</dd></div>
        </dl>
      </div>
      <button
        type="button"
        className={`tarjeta__fav ${esFavorito ? 'activo' : ''}`}
        onClick={() => onAlternarFavorito(piloto.id)}
        aria-pressed={esFavorito}
        aria-label={esFavorito ? `Quitar a ${piloto.nombre} de favoritos` : `Añadir a ${piloto.nombre} a favoritos`}
      >
        {esFavorito ? '★' : '☆'}
      </button>
    </article>
  )
}
