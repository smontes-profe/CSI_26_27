import './App.css'
import { Producto } from './Producto'

type ProductoDatos = {
  id: number
  nombre: string
  precio: number
  categoria: string
  disponible: boolean
  imagen: string
}

const productos: ProductoDatos[] = [
  {
    id: 1,
    nombre: 'Teclado mecánico AULA F75',
    precio: 49.95,
    categoria: 'Periféricos',
    disponible: true,
    imagen: 'https://thumb.pccomponentes.com/w-530-530/articles/1120/11209132/6959-teclado-mecanico-para-gaming-aula-f75-75-inalambrico-rgb-hot-swap-leobog-reaper-con-conexion-bluetooth-opiniones.jpg',
  },
  {
    id: 2,
    nombre: 'Ratón Forgeon Perdition RGB',
    precio: 39.95,
    categoria: 'Periféricos',
    disponible: false,
    imagen: 'https://thumb.pccomponentes.com/w-530-530/articles/43/433873/1470-forgeon-perdition-rgb-raton-gaming-16000-dpi-negro.jpg',
  },
  {
    id: 3,
    nombre: 'Monitor AOC CU34G4 34"',
    precio: 189.90,
    categoria: 'Periféricos',
    disponible: true,
    imagen: 'https://thumb.pccomponentes.com/w-530-530/articles/1091/10917377/1890-monitor-aoc-cu34g4-34-wqhd-180-hz-fast-va-curvo-1-ms-hdr10-ajustable-en-altura.jpg',
  },
  {
    id: 4,
    nombre: 'Samsung 9100 PRO 1TB NVMe',
    precio: 224,
    categoria: 'Componentes',
    disponible: true,
    imagen: 'https://thumb.pccomponentes.com/w-530-530/articles/1087/10876987/1144-samsung-9100-pro-1tb-nvme-m2-ssd-pcie-50.jpg',
  },
]

function App() {
  return (
    <main className="min-h-screen bg-slate-900 px-6 py-10">
      <h1>
        <span className="text-white">Catálogo de productos</span>
      </h1>
      <br></br>

      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {productos.map((producto) => (
          <Producto
            key={producto.id}
            nombre={producto.nombre}
            precio={producto.precio}
            disponible={producto.disponible}
            imagen={producto.imagen}
          />
        ))}
      </div>
    </main>
  )
}

export default App
