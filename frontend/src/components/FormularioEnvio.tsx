import { useState } from 'react'
import type { FormEvent } from 'react'
import { CampoFormulario } from './CampoFormulario'

type DatosEnvio = {
  nombre: string
  apellidos: string
  email: string
  codigoPostal: string
}

export function FormularioEnvio() {
  const [datos, setDatos] = useState<DatosEnvio>({
    nombre: '',
    apellidos: '',
    email: '',
    codigoPostal: '',
  })
  const [errores, setErrores] = useState({ email: '', codigoPostal: '' })
  const [datosValidos, setDatosValidos] = useState(false)

  function actualizarCampo(campo: keyof DatosEnvio, valor: string) {
    setDatos((datosAnteriores) => ({ ...datosAnteriores, [campo]: valor }))
    setDatosValidos(false)
  }

  function gestionarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    const email = datos.email.trim()
    const codigoPostal = datos.codigoPostal.trim()
    let errorCodigoPostal = ''

    if (!codigoPostal) {
      errorCodigoPostal = 'Introduce el código postal.'
    } else if (!/^[0-9]{5}$/.test(codigoPostal)) {
      errorCodigoPostal = 'El código postal debe contener exactamente cinco dígitos.'
    }

    const nuevosErrores = {
      email: email ? '' : 'Introduce el correo electrónico.',
      codigoPostal: errorCodigoPostal,
    }

    setErrores(nuevosErrores)
    setDatosValidos(!nuevosErrores.email && !nuevosErrores.codigoPostal)
  }

  return (
    <section
      aria-labelledby="titulo-envio"
      className="mt-10 rounded-xl border border-neutro-200 bg-white p-catalogo dark:border-slate-700 dark:bg-slate-900"
    >
      <h2 id="titulo-envio" className="text-2xl font-bold">Datos de envío</h2>
      <p className="mt-2 text-sm">Los campos indicados como obligatorios deben completarse.</p>

      <form className="mt-4 grid gap-4 tablet:grid-cols-2" onSubmit={gestionarEnvio} noValidate>
        <CampoFormulario
          id="nombre"
          etiqueta="Nombre"
          autoComplete="given-name"
          valor={datos.nombre}
          alCambiar={(valor) => actualizarCampo('nombre', valor)}
        />
        <CampoFormulario
          id="apellidos"
          etiqueta="Apellidos"
          autoComplete="family-name"
          valor={datos.apellidos}
          alCambiar={(valor) => actualizarCampo('apellidos', valor)}
        />
        <CampoFormulario
          id="email"
          etiqueta="Correo electrónico"
          tipo="email"
          autoComplete="email"
          obligatorio
          valor={datos.email}
          alCambiar={(valor) => actualizarCampo('email', valor)}
          error={errores.email}
        />
        <CampoFormulario
          id="codigo-postal"
          etiqueta="Código postal"
          modoEntrada="numeric"
          autoComplete="postal-code"
          obligatorio
          valor={datos.codigoPostal}
          alCambiar={(valor) => actualizarCampo('codigoPostal', valor)}
          error={errores.codigoPostal}
        />

        <div className="tablet:col-span-2">
          <button
            type="submit"
            className="rounded-lg bg-marca-700 px-4 py-2 font-bold text-white hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 dark:bg-sky-300 dark:text-slate-950 dark:hover:bg-sky-200 dark:focus-visible:outline-sky-300"
          >
            Validar datos
          </button>
          {datosValidos && (
            <p role="status" className="mt-3 font-bold">Datos válidos para la simulación.</p>
          )}
        </div>
      </form>
    </section>
  )
}
