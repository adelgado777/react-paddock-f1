import FormularioPrediccion from '../components/FormularioPrediccion.jsx'
import ListaPredicciones from '../components/ListaPredicciones.jsx'

export default function PaginaPredicciones({ pilotos, predicciones, onAnadir, onBorrar }) {
  return (
    <>
      <div className="titulo-pagina">
        <h2>Mis predicciones</h2>
        <span className="etiqueta">{predicciones.length} guardadas</span>
      </div>
      <div className="dos-columnas">
        <FormularioPrediccion pilotos={pilotos} onAnadir={onAnadir} />
        <ListaPredicciones predicciones={predicciones} pilotos={pilotos} onBorrar={onBorrar} />
      </div>
    </>
  )
}
