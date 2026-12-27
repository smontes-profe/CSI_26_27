import { useEffect, useState } from 'react'

type Tema = 'auto' | 'claro' | 'oscuro'

export function SelectorTema() {
  const [tema, setTema] = useState<Tema>('auto')

  useEffect(() => {
    const preferenciaSistema = window.matchMedia('(prefers-color-scheme: dark)')

    function actualizarTema() {
      const modoOscuro = tema === 'oscuro' || (tema === 'auto' && preferenciaSistema.matches)
      document.documentElement.classList.toggle('dark', modoOscuro)
    }

    actualizarTema()
    preferenciaSistema.addEventListener('change', actualizarTema)

    return () => preferenciaSistema.removeEventListener('change', actualizarTema)
  }, [tema])

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="tema" className="text-sm font-bold text-white">
        Tema
      </label>
      <select
        id="tema"
        value={tema}
        onChange={(event) => {
          const valor = event.target.value
          if (valor === 'auto' || valor === 'claro' || valor === 'oscuro') {
            setTema(valor)
          } else {
            throw new Error(`Tema no reconocido: ${valor}`)
          }
        }}
        className="rounded-md border border-neutro-200 bg-white px-2 py-1 text-sm text-neutro-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white dark:border-slate-600 dark:bg-slate-800 dark:text-white"
      >
        <option value="auto">Auto</option>
        <option value="claro">Claro</option>
        <option value="oscuro">Oscuro</option>
      </select>
    </div>
  )
}
