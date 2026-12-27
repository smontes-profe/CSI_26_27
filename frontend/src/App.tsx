import { Cabecera } from './components/Cabecera'
import { ListaProductos } from './components/ListaProductos'
import { PiePagina } from './components/PiePagina'
import { productos } from './data/productos'

function App() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Cabecera />
      <main id="catalogo" className="flex-1 bg-slate-100 px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <ListaProductos productos={productos} />
        </div>
      </main>
      <PiePagina />
    </div>
  )
}

export default App
