import TablaEscuderias from '../components/TablaEscuderias.jsx'

export default function PaginaEscuderias({ escuderias }) {
  return (
    <>
      <div className="titulo-pagina">
        <h2>Mundial de constructores</h2>
      </div>
      <TablaEscuderias escuderias={escuderias} />
    </>
  )
}
