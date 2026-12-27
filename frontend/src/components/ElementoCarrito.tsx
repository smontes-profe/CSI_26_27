import type { LineaCarrito } from "../types/LineaCarrito";
import { formatearPrecio } from "../utils/formatearPrecio";

interface ElementoCarritoProps {
  linea: LineaCarrito;
  aumentar: () => void;
  reducir: () => void;
  eliminar: () => void;
}

const estiloBoton =
  "min-h-11 min-w-11 rounded-lg border border-marca-700 px-3 py-2 font-bold text-marca-700 hover:bg-neutro-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 motion-safe:transition-colors dark:border-sky-300 dark:text-sky-300 dark:hover:bg-slate-800 dark:focus-visible:outline-sky-300";

export function ElementoCarrito({
  linea,
  aumentar,
  reducir,
  eliminar,
}: ElementoCarritoProps) {
  const { producto, cantidad } = linea;

  return (
    <li className="min-w-0 rounded-lg border border-neutro-200 p-4 wrap-anywhere tablet:flex tablet:items-start tablet:gap-4 dark:border-slate-700">
      <img
        src={producto.imagen}
        alt=""
        className="hidden h-24 w-24 shrink-0 rounded-lg bg-white object-contain tablet:block"
      />
      <div className="min-w-0 flex-1 tablet:flex tablet:justify-between tablet:gap-4">
        <div>
          <h3 className="text-lg font-bold">{producto.nombre}</h3>
          <p>Precio unitario: {formatearPrecio(producto.precio)}</p>
          <p aria-live="polite" aria-atomic="true">
            Cantidad: {cantidad}
          </p>
          <p className="font-bold">
            Subtotal: {formatearPrecio(producto.precio * cantidad)}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 tablet:mt-0">
          <button
            type="button"
            className={estiloBoton}
            aria-label={`Reducir cantidad de ${producto.nombre}`}
            onClick={reducir}
          >
            −
          </button>
          <button
            type="button"
            className={estiloBoton}
            aria-label={`Aumentar cantidad de ${producto.nombre}`}
            onClick={aumentar}
          >
            +
          </button>
          <button
            type="button"
            className={estiloBoton}
            aria-label={`Eliminar ${producto.nombre} del carrito`}
            onClick={eliminar}
          >
            Eliminar
          </button>
        </div>
      </div>
    </li>
  );
}
