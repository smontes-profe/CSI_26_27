export function Cabecera() {
  return (
    <header className="bg-slate-900 px-6 py-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <h1 className="text-center text-2xl font-bold text-white sm:text-left sm:text-3xl">
          Catálogo de productos
        </h1>

        <nav aria-label="Navegación principal">
          <a className="font-bold text-white underline hover:text-emerald-300" href="#catalogo">
            Catálogo
          </a>
        </nav>
      </div>
    </header>
  )
}
