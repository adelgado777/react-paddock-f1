import { useState } from 'react'
import Buscador from '../components/Buscador.jsx'
import ListaPilotos from '../components/ListaPilotos.jsx'

export default function PaginaPilotos({ pilotos, favoritos, onAlternarFavorito, ronda }) {
  const [texto, setTexto] = useState('')
  const [soloFavoritos, setSoloFavoritos] = useState(false)

  const busqueda = texto.trim().toLowerCase()
  const filtrados = pilotos.filter((p) => {
    const coincide =
      p.nombre.toLowerCase().includes(busqueda) || p.escuderia.toLowerCase().includes(busqueda)
    return coincide && (!soloFavoritos || favoritos.includes(p.id))
  })

  return (
    <>
      <div className="titulo-pagina">
        <h2>Clasificación de pilotos</h2>
        <span className="etiqueta">Tras la ronda {ronda}</span>
      </div>
      <Buscador
        texto={texto}
        onCambiarTexto={setTexto}
        soloFavoritos={soloFavoritos}
        onCambiarSoloFavoritos={setSoloFavoritos}
      />
      <ListaPilotos pilotos={filtrados} favoritos={favoritos} onAlternarFavorito={onAlternarFavorito} />
    </>
  )
}
