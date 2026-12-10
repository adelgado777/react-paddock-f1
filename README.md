# Paddock · Formula 1 (React)

Web hecha con **React + Vite** para el trabajo por parejas «Una web, tres frameworks» (DAW · Desarrollo Web en Entorno Cliente).

**Pareja:** _Nombre Apellido1 Apellido2_ y _Nombre Apellido1 Apellido2_

## Tema y qué hace

Seguimiento de la temporada actual de Fórmula 1 con datos reales de la API pública [Jolpica-F1](https://github.com/jolpica/jolpica-f1):

- **Pilotos**: clasificación del mundial con buscador (piloto o escudería), filtro «solo favoritos» y estrella para marcar favoritos.
- **Escuderías**: mundial de constructores con barras de puntos.
- **Predicciones**: formulario para apostar quién ganará cada carrera (con validación) y lista de predicciones guardadas.

Los favoritos y las predicciones se guardan en `localStorage`. Si la API falla aparece un aviso con botón **Reintentar**.

![Captura de la web](docs/captura.jpg)

## Cómo arrancarla

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Requisitos del trabajo

| N.º | Requisito | Dónde |
| --- | --- | --- |
| 1 | 4+ componentes propios en su archivo | `src/components/` (Cabecera, Buscador, ListaPilotos, TarjetaPiloto, TablaEscuderias, FormularioPrediccion, ListaPredicciones, Estado) |
| 2 | Padre → hijo | `ListaPilotos` pasa `piloto` y `esFavorito` a `TarjetaPiloto` |
| 3 | Hijo → padre | `TarjetaPiloto` llama a `onAlternarFavorito(id)` |
| 4 | Estado visible | Contador ★ de favoritos en la cabecera |
| 5 | Lista con `key` | `pilotos.map(... key={piloto.id})` |
| 6 | Formulario controlado + validación | `FormularioPrediccion.jsx` |
| 7 | Contenido condicional | «No hay pilotos que coincidan…», carga, error |
| 8 | API + `localStorage` con mensaje si falla | `services/f1Api.js`, `hooks/useLocalStorage.js`, `Estado.jsx` |
| 9 | Estilos propios | `src/index.css` |

**Mejoras opcionales:** router (React Router, 3 páginas) y diseño adaptado a móvil.
