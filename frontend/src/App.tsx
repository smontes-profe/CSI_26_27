import './App.css'
import { Producto } from './Producto'

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-900">
      <Producto nombre="Teclado" precio={49.95} disponible={true} />
      <Producto nombre="Ratón" precio={19.95} disponible={false} />
    </div>
  )
}

export default App
