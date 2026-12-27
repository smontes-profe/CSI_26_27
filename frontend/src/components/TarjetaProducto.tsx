import type { Producto } from '../types/Producto'
import { formatearPrecio } from '../utils/formatearPrecio'

interface TarjetaProductoProps {
  producto: Producto
  agregarAlCarrito: (producto: Producto) => void
}

export function TarjetaProducto({ producto, agregarAlCarrito }: TarjetaProductoProps) {
  const estiloDisponibilidad = producto.disponible
    ? 'cursor-pointer bg-white dark:bg-slate-900 motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md motion-safe:active:scale-[0.99]'
    : 'cursor-not-allowed bg-neutro-100 dark:bg-slate-800'

  return (
    <article className={`relative flex h-full min-w-0 flex-col rounded-xl border border-neutro-200 p-catalogo text-left wrap-anywhere text-neutro-900 shadow-sm dark:border-slate-700 dark:text-slate-100 ${estiloDisponibilidad}`}>
      <img
        src={producto.imagen}
        alt={`Fotografía ilustrativa de ${producto.nombre}`}
        className={`h-48 w-full shrink-0 object-contain ${producto.disponible ? '' : 'opacity-60 grayscale'}`}
      />

      <div className="flex min-h-0 flex-1 flex-col gap-2 pt-4">
        <p className="text-sm text-neutro-600 dark:text-slate-300">{producto.categoria}</p>
        <h2 className="text-xl font-bold text-neutro-900 dark:text-slate-100">{producto.nombre}</h2>
        <p className="text-neutro-600 dark:text-slate-300">{producto.descripcion}</p>
        <p className="text-lg font-bold text-marca-700 dark:text-sky-300">
          {formatearPrecio(producto.precio)}
        </p>
        <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
          {producto.disponible ? 'Disponible' : 'No disponible'}
        </p>

        {/* El pseudoelemento amplía el área de clic a toda la tarjeta. */}
        <button
          type="button"
          disabled={!producto.disponible}
          onClick={() => agregarAlCarrito(producto)}
          aria-label={`Añadir ${producto.nombre} al carrito`}
          className="mt-auto cursor-pointer rounded-lg bg-marca-700 px-4 py-2 font-bold text-white after:absolute after:inset-0 enabled:hover:bg-slate-900 enabled:active:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 disabled:cursor-not-allowed disabled:bg-neutro-200 disabled:text-neutro-600 motion-safe:transition-colors motion-safe:duration-200 dark:bg-sky-300 dark:text-slate-950 dark:enabled:hover:bg-sky-200 dark:enabled:active:bg-sky-100 dark:focus-visible:outline-sky-300 dark:disabled:bg-slate-700 dark:disabled:text-slate-300"
        >
          Añadir al carrito
        </button>
      </div>
    </article>
  )
}
