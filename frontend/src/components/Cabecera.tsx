export function Cabecera() {
  return (
    <header className="sticky top-0 z-20 w-full bg-marca-700 px-catalogo py-4">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 tablet:flex-row">
        <h1 className="text-center text-2xl font-bold text-white sm:text-3xl tablet:text-left">
          Catálogo de productos
        </h1>

        <nav aria-label="Navegación principal">
          <a
            className="rounded-sm font-bold text-white underline hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href="#catalogo"
          >
            Catálogo
          </a>
        </nav>
      </div>
    </header>
  )
}
