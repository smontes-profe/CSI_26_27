import { Cabecera } from './components/Cabecera'
import { ListaProductos } from './components/ListaProductos'
import { PiePagina } from './components/PiePagina'
import { productos } from './data/productos'

function App() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-neutro-100 font-sans text-neutro-900 dark:bg-slate-950 dark:text-slate-100">
      <Cabecera />
      <main id="catalogo" className="min-h-0 flex-1 scroll-mt-40 px-catalogo py-10">
        <div className="container mx-auto max-w-6xl">
          <ListaProductos productos={productos} />
        </div>
      </main>
      <PiePagina />
    </div>
  )
}

export default App
