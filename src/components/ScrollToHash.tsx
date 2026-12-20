import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Tras cada navegación, baja a la sección del hash (p. ej. `/#proyectos`)
 * o vuelve arriba si no hay hash. Depende de `key` para que volver a pulsar
 * el mismo enlace también funcione.
 */
function ScrollToHash() {
  const { hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [hash, key])

  return null
}

export default ScrollToHash
