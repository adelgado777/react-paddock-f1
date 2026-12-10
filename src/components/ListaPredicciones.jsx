export default function ListaPredicciones({ predicciones, pilotos, onBorrar }) {
  if (predicciones.length === 0) {
    return <p className="vacio">Aún no has hecho ninguna predicción. ¡Atrévete!</p>
  }

  const nombreDe = (id) => pilotos.find((p) => p.id === id)?.nombre ?? id

  return (
    <ul className="predicciones">
      {predicciones.map((p) => (
        <li key={p.id}>
          <div>
            <strong>{p.carrera}</strong>
            <span>Ganador: {nombreDe(p.pilotoId)}</span>
          </div>
          <button type="button" className="boton boton--secundario" onClick={() => onBorrar(p.id)}>
            Borrar
          </button>
        </li>
      ))}
    </ul>
  )
}
