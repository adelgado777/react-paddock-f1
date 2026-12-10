import TarjetaPiloto from './TarjetaPiloto.jsx'

// Pinta los pilotos recorriendo el array, con su id como key.
export default function ListaPilotos({ pilotos, favoritos, onAlternarFavorito }) {
  if (pilotos.length === 0) {
    return <p className="vacio">No hay pilotos que coincidan con la búsqueda.</p>
  }

  return (
    <section className="rejilla">
      {pilotos.map((piloto) => (
        <TarjetaPiloto
          key={piloto.id}
          piloto={piloto}
          esFavorito={favoritos.includes(piloto.id)}
          onAlternarFavorito={onAlternarFavorito}
        />
      ))}
    </section>
  )
}
