import { useRef } from 'react'
import type { LineaCarrito } from '../types/LineaCarrito'
import type { Producto } from '../types/Producto'
import { formatearPrecio } from '../utils/formatearPrecio'

interface CarritoProps {
  lineas: LineaCarrito[]
  agregarAlCarrito: (producto: Producto) => void
  reducirCantidad: (productoId: number) => void
  eliminarDelCarrito: (productoId: number) => void
}

const estiloBoton =
  'min-h-11 min-w-11 rounded-lg border border-marca-700 px-3 py-2 font-bold text-marca-700 hover:bg-neutro-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 motion-safe:transition-colors dark:border-sky-300 dark:text-sky-300 dark:hover:bg-slate-800 dark:focus-visible:outline-sky-300'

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
          {lineas.map(({ producto, cantidad }) => (
            <li
              key={producto.id}
              className="min-w-0 rounded-lg border border-neutro-200 p-4 wrap-anywhere tablet:flex tablet:items-start tablet:gap-4 dark:border-slate-700"
            >
              <img
                src={producto.imagen}
                alt=""
                className="hidden h-24 w-24 shrink-0 rounded-lg bg-white object-contain tablet:block"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold">{producto.nombre}</h3>
                <p>Precio unitario: {formatearPrecio(producto.precio)}</p>
                <p aria-live="polite" aria-atomic="true">Cantidad: {cantidad}</p>
                <p className="font-bold">
                  Subtotal: {formatearPrecio(producto.precio * cantidad)}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className={estiloBoton}
                    aria-label={`Reducir cantidad de ${producto.nombre}`}
                    onClick={() => {
                      if (cantidad === 1) tituloRef.current?.focus()
                      reducirCantidad(producto.id)
                    }}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    className={estiloBoton}
                    aria-label={`Aumentar cantidad de ${producto.nombre}`}
                    onClick={() => agregarAlCarrito(producto)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className={estiloBoton}
                    aria-label={`Eliminar ${producto.nombre} del carrito`}
                    onClick={() => {
                      tituloRef.current?.focus()
                      eliminarDelCarrito(producto.id)
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-lg font-bold" aria-live="polite" aria-atomic="true">
        Total: {formatearPrecio(total)}
      </p>
    </section>
  )
}
