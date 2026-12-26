import type { Producto } from '../types/Producto'

interface TarjetaProductoProps {
  producto: Producto
}

export function TarjetaProducto({ producto }: TarjetaProductoProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm">
      <img
        src={producto.imagen}
        alt={`Fotografía ilustrativa de ${producto.nombre}`}
        className="h-48 w-full object-contain"
      />

      <div className="flex flex-col gap-2 pt-4">
        <p className="text-sm text-slate-600">{producto.categoria}</p>
        <h2>
          <span className="font-bold text-slate-900">{producto.nombre}</span>
        </h2>
        <p className="text-slate-700">{producto.descripcion}</p>
        <p className="text-lg font-bold text-slate-900">
          {producto.precio.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}
        </p>
        <p className="text-sm font-bold text-slate-700">
          {producto.disponible ? 'Disponible' : 'No disponible'}
        </p>
      </div>
    </article>
  )
}
