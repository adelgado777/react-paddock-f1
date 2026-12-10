// API pública Jolpica-F1 (sucesora de Ergast). No necesita clave.
const BASE = 'https://api.jolpi.ca/ergast/f1/current'

// La API da la nacionalidad en inglés; traducimos las más habituales.
const PAISES = {
  Italian: 'Italia', Dutch: 'Países Bajos', British: 'Reino Unido', Monegasque: 'Mónaco',
  Australian: 'Australia', French: 'Francia', 'New Zealander': 'Nueva Zelanda', Spanish: 'España',
  German: 'Alemania', Thai: 'Tailandia', Canadian: 'Canadá', Brazilian: 'Brasil', Mexican: 'México',
  Finnish: 'Finlandia', Japanese: 'Japón', Chinese: 'China', American: 'EE. UU.', Argentine: 'Argentina',
  Austrian: 'Austria', Swiss: 'Suiza', Danish: 'Dinamarca', Swedish: 'Suecia',
}

async function pedir(ruta) {
  const respuesta = await fetch(`${BASE}/${ruta}`)
  if (!respuesta.ok) {
    throw new Error(`La API respondió con el código ${respuesta.status}`)
  }
  return respuesta.json()
}

export async function obtenerPilotos() {
  const datos = await pedir('driverStandings.json')
  const lista = datos.MRData.StandingsTable.StandingsLists[0]
  return {
    temporada: lista.season,
    ronda: lista.round,
    pilotos: lista.DriverStandings.map((d) => ({
      id: d.Driver.driverId,
      posicion: Number(d.position),
      puntos: Number(d.points),
      victorias: Number(d.wins),
      nombre: `${d.Driver.givenName} ${d.Driver.familyName}`,
      codigo: d.Driver.code ?? d.Driver.familyName.slice(0, 3).toUpperCase(),
      dorsal: d.Driver.permanentNumber ?? '–',
      nacionalidad: PAISES[d.Driver.nationality] ?? d.Driver.nationality,
      escuderia: d.Constructors[0]?.name ?? 'Sin equipo',
      escuderiaId: d.Constructors[0]?.constructorId ?? 'none',
    })),
  }
}

export async function obtenerEscuderias() {
  const datos = await pedir('constructorStandings.json')
  const lista = datos.MRData.StandingsTable.StandingsLists[0]
  return lista.ConstructorStandings.map((c) => ({
    id: c.Constructor.constructorId,
    posicion: Number(c.position),
    puntos: Number(c.points),
    victorias: Number(c.wins),
    nombre: c.Constructor.name,
    nacionalidad: c.Constructor.nationality,
  }))
}
