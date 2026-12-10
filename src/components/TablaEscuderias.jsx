import { colorEscuderia } from '../colores.js'

export default function TablaEscuderias({ escuderias }) {
  const maximo = Math.max(1, ...escuderias.map((e) => e.puntos))

  return (
    <ol className="escuderias">
      {escuderias.map((e) => (
        <li key={e.id} style={{ '--color-equipo': colorEscuderia(e.id) }}>
          <span className="escuderias__pos">{e.posicion}</span>
          <div className="escuderias__info">
            <strong>{e.nombre}</strong>
            <div className="escuderias__barra">
              <span style={{ width: `${(e.puntos / maximo) * 100}%` }} />
            </div>
          </div>
          <span className="escuderias__pts">{e.puntos} pts</span>
        </li>
      ))}
    </ol>
  )
}
