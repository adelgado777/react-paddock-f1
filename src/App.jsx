import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Cabecera from './components/Cabecera.jsx'
import { Cargando, MensajeError } from './components/Estado.jsx'
import PaginaPilotos from './pages/PaginaPilotos.jsx'
import PaginaEscuderias from './pages/PaginaEscuderias.jsx'
import PaginaPredicciones from './pages/PaginaPredicciones.jsx'
import { obtenerEscuderias, obtenerPilotos } from './services/f1Api.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'

export default function App() {
  const [pilotos, setPilotos] = useState([])
  const [escuderias, setEscuderias] = useState([])
  const [temporada, setTemporada] = useState(null)
  const [ronda, setRonda] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [favoritos, setFavoritos] = useLocalStorage('paddock-favoritos', [])
  const [predicciones, setPredicciones] = useLocalStorage('paddock-predicciones', [])

  // Cada vez que cambia "intento" se vuelven a pedir los datos (sirve para el botón Reintentar).
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let cancelado = false
    Promise.all([obtenerPilotos(), obtenerEscuderias()])
      .then(([datosPilotos, datosEscuderias]) => {
        if (cancelado) return
        setPilotos(datosPilotos.pilotos)
        setTemporada(datosPilotos.temporada)
        setRonda(datosPilotos.ronda)
        setEscuderias(datosEscuderias)
      })
      .catch((e) => {
        if (!cancelado) setError(e.message || 'Error de red')
      })
      .finally(() => {
        if (!cancelado) setCargando(false)
      })
    // Si el componente se desmonta antes de que llegue la respuesta, la ignoramos.
    return () => {
      cancelado = true
    }
  }, [intento])

  function reintentar() {
    setCargando(true)
    setError(null)
    setIntento((n) => n + 1)
  }

  // La tarjeta (hija) avisa con el id; aquí (padre) se cambia el estado.
  function alternarFavorito(id) {
    setFavoritos((actuales) =>
      actuales.includes(id) ? actuales.filter((f) => f !== id) : [...actuales, id],
    )
  }

  function anadirPrediccion(nueva) {
    setPredicciones((actuales) => [{ id: crypto.randomUUID(), ...nueva }, ...actuales])
  }

  function borrarPrediccion(id) {
    setPredicciones((actuales) => actuales.filter((p) => p.id !== id))
  }

  let contenido
  if (cargando) {
    contenido = <Cargando />
  } else if (error) {
    contenido = <MensajeError mensaje={error} onReintentar={reintentar} />
  } else {
    contenido = (
      <Routes>
        <Route
          path="/"
          element={
            <PaginaPilotos
              pilotos={pilotos}
              favoritos={favoritos}
              onAlternarFavorito={alternarFavorito}
              ronda={ronda}
            />
          }
        />
        <Route path="/escuderias" element={<PaginaEscuderias escuderias={escuderias} />} />
        <Route
          path="/predicciones"
          element={
            <PaginaPredicciones
              pilotos={pilotos}
              predicciones={predicciones}
              onAnadir={anadirPrediccion}
              onBorrar={borrarPrediccion}
            />
          }
        />
        <Route path="*" element={<p className="vacio">Esta página se ha salido en la primera curva.</p>} />
      </Routes>
    )
  }

  return (
    <>
      <Cabecera numFavoritos={favoritos.length} temporada={temporada} />
      <main className="contenedor">{contenido}</main>
      <footer className="pie">Datos: API pública Jolpica-F1 · Proyecto de clase DAW</footer>
    </>
  )
}
