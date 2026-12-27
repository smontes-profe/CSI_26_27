import { useRef } from 'react'
import type { LineaCarrito } from '../types/LineaCarrito'
import type { Producto } from '../types/Producto'
import { formatearPrecio } from '../utils/formatearPrecio'
import { ElementoCarrito } from './ElementoCarrito'

interface CarritoProps {
  lineas: LineaCarrito[]
  agregarAlCarrito: (producto: Producto) => void
  reducirCantidad: (productoId: number) => void
  eliminarDelCarrito: (productoId: number) => void
}

export function Carrito({
  lineas,
  agregarAlCarrito,
  reducirCantidad,
  eliminarDelCarrito,
}: CarritoProps) {
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const total = lineas.reduce(
    (suma, linea) => suma + linea.producto.precio * linea.cantidad,
    0,
  )

  function reducirLinea(linea: LineaCarrito) {
    if (linea.cantidad === 1) tituloRef.current?.focus()
    reducirCantidad(linea.producto.id)
  }

  function eliminarLinea(linea: LineaCarrito) {
    tituloRef.current?.focus()
    eliminarDelCarrito(linea.producto.id)
  }

  return (
    <section
      id="carrito"
      aria-labelledby="titulo-carrito"
      className="mt-10 scroll-mt-40 rounded-xl border border-neutro-200 bg-white p-catalogo dark:border-slate-700 dark:bg-slate-900"
    >
      <h2
        id="titulo-carrito"
        ref={tituloRef}
        tabIndex={-1}
        className="text-2xl font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 dark:focus-visible:outline-sky-300"
      >
        Carrito
      </h2>

      {lineas.length === 0 ? (
        <p className="mt-4">El carrito está vacío.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {lineas.map((linea) => (
            <ElementoCarrito
              key={linea.producto.id}
              linea={linea}
              aumentar={() => agregarAlCarrito(linea.producto)}
              reducir={() => reducirLinea(linea)}
              eliminar={() => eliminarLinea(linea)}
            />
          ))}
        </ul>
      )}

      <p className="mt-4 text-lg font-bold" aria-live="polite" aria-atomic="true">
        Total: {formatearPrecio(total)}
      </p>
    </section>
  )
}
