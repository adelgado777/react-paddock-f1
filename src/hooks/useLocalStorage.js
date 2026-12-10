import { useEffect, useState } from 'react'

// Igual que useState, pero guarda el valor en localStorage para que siga al recargar.
export function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave)
      return guardado !== null ? JSON.parse(guardado) : valorInicial
    } catch {
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(clave, JSON.stringify(valor))
    } catch {
      // Si el navegador no deja guardar (modo privado, cuota llena…), seguimos en memoria.
    }
  }, [clave, valor])

  return [valor, setValor]
}
