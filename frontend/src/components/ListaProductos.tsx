import type { Producto } from '../types/Producto'
import { TarjetaProducto } from './TarjetaProducto'

interface ListaProductosProps {
  productos: Producto[]
}

export function ListaProductos({ productos }: ListaProductosProps) {
  return (
    <div className="grid grid-cols-1 gap-catalogo tablet:grid-cols-2 lg:grid-cols-3">
      {productos.map((producto) => (
        <TarjetaProducto key={producto.id} producto={producto} />
      ))}
    </div>
  )
}
