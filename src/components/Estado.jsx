// Mensajes de carga y de error de la API.
export function Cargando() {
  return (
    <div className="estado">
      <div className="semaforo" aria-hidden="true"><span /><span /><span /><span /><span /></div>
      <p>Cargando datos de la API…</p>
    </div>
  )
}

export function MensajeError({ mensaje, onReintentar }) {
  return (
    <div className="estado estado--error" role="alert">
      <p><strong>Bandera roja:</strong> no se han podido cargar los datos.</p>
      <p className="estado__detalle">{mensaje}</p>
      <button type="button" className="boton" onClick={onReintentar}>Reintentar</button>
    </div>
  )
}
