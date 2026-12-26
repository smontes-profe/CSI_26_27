interface ProductoProps {
  nombre: string
  precio: number
  disponible: boolean
  imagen: string
}

export function Producto({ nombre, precio, disponible, imagen }: ProductoProps) {
  return (
    <article className="w-64 max-w-full rounded-xl bg-white p-6 text-center shadow-lg">
      <img src={imagen} alt="" className="mb-4 h-40 w-full rounded-lg object-contain" />
      <h2>
        <span className="font-bold text-slate-900">{nombre}</span>
      </h2>
      <p className="text-lg text-slate-700">{precio} EUR</p>
      {disponible && (
        <button type="button" className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 font-bold
         text-white hover:bg-emerald-700 focus-visible:outline-2
          focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          Comprar
        </button>
      )}
    </article>
  )
}