// Color de cada escudería para la franja lateral de las tarjetas.
const COLORES = {
  mercedes: '#27f4d2',
  red_bull: '#3671c6',
  ferrari: '#e8002d',
  mclaren: '#ff8000',
  aston_martin: '#229971',
  alpine: '#ff87bc',
  williams: '#64c4ff',
  rb: '#6692ff',
  sauber: '#52e252',
  audi: '#bb0a30',
  haas: '#b6babd',
  cadillac: '#c9a24d',
}

export function colorEscuderia(id) {
  return COLORES[id] ?? '#8a8f98'
}
