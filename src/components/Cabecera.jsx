import { NavLink } from 'react-router-dom'

// Cabecera con el logo, la navegación y el contador de favoritos.
export default function Cabecera({ numFavoritos, temporada }) {
  return (
    <header className="cabecera">
      <div className="cabecera__marca">
        <span className="cabecera__logo" aria-hidden="true">P</span>
        <div>
          <h1>Paddock</h1>
          <p>Temporada {temporada ?? '…'} de Formula 1</p>
        </div>
      </div>
      <nav className="cabecera__nav">
        <NavLink to="/" end>Pilotos</NavLink>
        <NavLink to="/escuderias">Escuderías</NavLink>
        <NavLink to="/predicciones">Predicciones</NavLink>
      </nav>
      <div className="cabecera__favs" title="Pilotos favoritos">
        <span aria-hidden="true">★</span> {numFavoritos}
      </div>
    </header>
  )
}
