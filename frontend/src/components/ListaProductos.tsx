import type { Producto } from '../types/Producto'
import { TarjetaProducto } from './TarjetaProducto'

interface ListaProductosProps {
  productos: Producto[]
  agregarAlCarrito: (producto: Producto) => void
}

export function ListaProductos({ productos, agregarAlCarrito }: ListaProductosProps) {
  return (
    <section
      className="grid w-full grid-cols-1 items-stretch gap-catalogo tablet:grid-cols-2 lg:grid-cols-3"
      aria-label="Listado de productos"
    >
      {productos.map((producto) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          agregarAlCarrito={agregarAlCarrito}
        />
      ))}
    </section>
  )
}
