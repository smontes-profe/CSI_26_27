import { SelectorTema } from './SelectorTema'

export function Cabecera() {
  return (
    <header className="sticky top-0 z-20 w-full bg-marca-700 px-catalogo py-4 dark:border-b dark:border-slate-800 dark:bg-slate-950">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 tablet:flex-row">
        <h1 className="text-center text-2xl font-bold text-white sm:text-3xl tablet:text-left">
          Catálogo de productos
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <nav aria-label="Navegación principal">
            <a
              className="rounded-sm font-bold text-white underline hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white dark:hover:text-sky-300"
              href="#catalogo"
            >
              Catálogo
            </a>
          </nav>
          <SelectorTema />
        </div>
      </div>
    </header>
  )
}
