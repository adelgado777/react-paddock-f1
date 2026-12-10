import { useState } from 'react'

// Formulario con campos controlados y validación antes de enviar.
export default function FormularioPrediccion({ pilotos, onAnadir }) {
  const [carrera, setCarrera] = useState('')
  const [pilotoId, setPilotoId] = useState('')
  const [error, setError] = useState('')

  function enviar(e) {
    e.preventDefault()
    if (carrera.trim().length < 3) {
      setError('Escribe el nombre de la carrera (mínimo 3 letras).')
      return
    }
    if (!pilotoId) {
      setError('Elige qué piloto crees que ganará.')
      return
    }
    onAnadir({ carrera: carrera.trim(), pilotoId })
    setCarrera('')
    setPilotoId('')
    setError('')
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h2>Nueva predicción</h2>
      <label>
        Carrera
        <input
          type="text"
          value={carrera}
          onChange={(e) => setCarrera(e.target.value)}
          placeholder="Ej.: GP de España"
        />
      </label>
      <label>
        Ganador
        <select value={pilotoId} onChange={(e) => setPilotoId(e.target.value)}>
          <option value="">— Elige piloto —</option>
          {pilotos.map((p) => (
            <option key={p.id} value={p.id}>{p.nombre} ({p.escuderia})</option>
          ))}
        </select>
      </label>
      {error && <p className="formulario__error" role="alert">{error}</p>}
      <button type="submit" className="boton">Guardar predicción</button>
    </form>
  )
}
