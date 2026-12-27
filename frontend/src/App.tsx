import { useState } from "react";
import { Cabecera } from "./components/Cabecera";
import { Carrito } from "./components/Carrito";
import { FormularioEnvio } from "./components/FormularioEnvio";
import { ListaProductos } from "./components/ListaProductos";
import { PiePagina } from "./components/PiePagina";
import { productos } from "./data/productos";
import type { LineaCarrito } from "./types/LineaCarrito";
import type { Producto } from "./types/Producto";

function App() {
  const [carrito, setCarrito] = useState<LineaCarrito[]>([]);

  function agregarAlCarrito(producto: Producto) {
    if (!producto.disponible) {
      console.warn(`No se puede añadir el producto no disponible: ${producto.nombre}`);
      return;
    }

    setCarrito((carritoAnterior) => {
      const lineaExistente = carritoAnterior.find(
        (linea) => linea.producto.id === producto.id,
      );

      if (lineaExistente) {
        return carritoAnterior.map((linea) =>
          linea.producto.id === producto.id
            ? { ...linea, cantidad: linea.cantidad + 1 }
            : linea,
        );
      }

      return [...carritoAnterior, { producto, cantidad: 1 }];
    });
  }

  function reducirCantidad(productoId: number) {
    setCarrito((carritoAnterior) =>
      carritoAnterior
        .map((linea) =>
          linea.producto.id === productoId
            ? { ...linea, cantidad: linea.cantidad - 1 }
            : linea,
        )
        .filter((linea) => linea.cantidad > 0),
    );
  }

  function eliminarDelCarrito(productoId: number) {
    setCarrito((carritoAnterior) =>
      carritoAnterior.filter((linea) => linea.producto.id !== productoId),
    );
  }

  const cantidadProductos = carrito.reduce(
    (total, linea) => total + linea.cantidad,
    0,
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-neutro-100 font-sans text-neutro-900 dark:bg-slate-950 dark:text-slate-100">
      <Cabecera />
      <main
        id="catalogo"
        className="min-h-0 flex-1 scroll-mt-40 px-catalogo py-10"
      >
        <div className="container mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-bold" aria-live="polite" aria-atomic="true">
            Carrito: {cantidadProductos} {cantidadProductos === 1 ? "producto" : "productos"}
          </p>
          <a
            href="#carrito"
            className="mb-4 inline-block font-bold text-marca-700 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca-700 dark:text-sky-300 dark:focus-visible:outline-sky-300"
          >
            Ver carrito
          </a>
          <ListaProductos productos={productos} agregarAlCarrito={agregarAlCarrito} />
          <Carrito
            lineas={carrito}
            agregarAlCarrito={agregarAlCarrito}
            reducirCantidad={reducirCantidad}
            eliminarDelCarrito={eliminarDelCarrito}
          />
          <FormularioEnvio />
        </div>
      </main>
      <PiePagina />
    </div>
  );
}

export default App;
