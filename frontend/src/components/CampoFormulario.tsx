interface CampoFormularioProps {
  id: string
  etiqueta: string
  valor: string
  alCambiar: (valor: string) => void
  tipo?: 'text' | 'email'
  autoComplete?: string
  modoEntrada?: 'numeric'
  obligatorio?: boolean
  error?: string
}

export function CampoFormulario({
  id,
  etiqueta,
  valor,
  alCambiar,
  tipo = 'text',
  autoComplete,
  modoEntrada,
  obligatorio = false,
  error,
}: CampoFormularioProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-bold">
        {etiqueta}{obligatorio && ' (obligatorio)'}
      </label>
      <input
        id={id}
        type={tipo}
        autoComplete={autoComplete}
        inputMode={modoEntrada}
        required={obligatorio}
        className="w-full rounded-lg border border-neutro-200 bg-white px-3 py-2 text-neutro-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus-visible:outline-sky-300"
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `error-${id}` : undefined}
      />
      {error && (
        <p id={`error-${id}`} role="alert" className="mt-1 text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}
