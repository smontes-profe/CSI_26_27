import type { Producto } from '../types/Producto'

interface TarjetaProductoProps {
  producto: Producto
}

export function TarjetaProducto({ producto }: TarjetaProductoProps) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-xl border border-neutro-200 bg-white p-catalogo text-left wrap-anywhere text-neutro-900 shadow-sm">
      <img
        src={producto.imagen}
        alt={`Fotografía ilustrativa de ${producto.nombre}`}
        className="h-48 w-full shrink-0 object-contain"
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
      </div>
    </article>
  )
}
