// Campo controlado: el valor vive en el padre y llega por props.
export default function Buscador({ texto, onCambiarTexto, soloFavoritos, onCambiarSoloFavoritos }) {
  return (
    <div className="buscador">
      <input
        type="search"
        placeholder="Busca piloto o escudería…"
        value={texto}
        onChange={(e) => onCambiarTexto(e.target.value)}
        aria-label="Buscar piloto o escudería"
      />
      <label className="buscador__check">
        <input
          type="checkbox"
          checked={soloFavoritos}
          onChange={(e) => onCambiarSoloFavoritos(e.target.checked)}
        />
        Solo favoritos
      </label>
    </div>
  )
}
