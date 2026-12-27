import type { Producto } from '../types/Producto'

interface TarjetaProductoProps {
  producto: Producto
}

export function TarjetaProducto({ producto }: TarjetaProductoProps) {
  const estiloDisponibilidad = producto.disponible
    ? 'cursor-pointer bg-white motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 hover:shadow-md motion-safe:active:scale-[0.99]'
    : 'cursor-not-allowed bg-neutro-100'

  return (
    <article className={`relative flex h-full min-w-0 flex-col rounded-xl border border-neutro-200 p-catalogo text-left wrap-anywhere text-neutro-900 shadow-sm ${estiloDisponibilidad}`}>
      <img
        src={producto.imagen}
        alt={`Fotografía ilustrativa de ${producto.nombre}`}
        className={`h-48 w-full shrink-0 object-contain ${producto.disponible ? '' : 'opacity-60 grayscale'}`}
      />

      <div className="flex min-h-0 flex-1 flex-col gap-2 pt-4">
        <p className="text-sm text-neutro-600">{producto.categoria}</p>
        <h2 className="text-xl font-bold text-neutro-900">{producto.nombre}</h2>
        <p className="text-neutro-600">{producto.descripcion}</p>
        <p className="text-lg font-bold text-marca-700">
          {producto.precio.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}
        </p>
        <p className="text-sm font-bold text-slate-700">
          {producto.disponible ? 'Disponible' : 'No disponible'}
        </p>

        {/* El pseudoelemento amplía el área de clic a toda la tarjeta. */}
        <button
          type="button"
          disabled={!producto.disponible}
          aria-label={`Añadir ${producto.nombre} al carrito`}
          className="mt-auto cursor-pointer rounded-lg bg-marca-700 px-4 py-2 font-bold text-white after:absolute after:inset-0 enabled:hover:bg-slate-900 enabled:active:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 disabled:cursor-not-allowed disabled:bg-neutro-200 disabled:text-neutro-600 motion-safe:transition-colors motion-safe:duration-200"
        >
          Añadir al carrito
        </button>
      </div>
    </article>
  )
}
