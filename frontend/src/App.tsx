import { useState } from "react";

/*
Detalles útiles de Tailwind usados aquí:
* tabular-nums: En el contador, hace que todos los números ocupen el mismo ancho
   para que el diseño no "tiemble" al pasar de 1 a 8.
* active:scale-95: Encoge ligeramente el botón al hacer clic para darle
   un efecto táctil agradable.
* Template literals (`${color}`): En el selector de color, permite combinar 
   clases fijas de Tailwind con la clase guardada en el estado useState.
*/

function App() {
  const [color, setColor] = useState("bg-slate-100");

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 transition-colors duration-300 ${color}`}
    >
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg text-center max-w-sm w-full border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-2">
          Selector de Color
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Clase actual:{" "}
          <span className="font-mono font-semibold text-slate-700">
            {color}
          </span>
        </p>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setColor("bg-red-200")}
            className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 active:scale-95 text-white font-medium transition cursor-pointer"
          >
            Rojo
          </button>

          <button
            type="button"
            onClick={() => setColor("bg-green-200")}
            className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 active:scale-95 text-white font-medium transition cursor-pointer"
          >
            Verde
          </button>

          <button
            type="button"
            onClick={() => setColor("bg-blue-200")}
            className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-medium transition cursor-pointer"
          >
            Azul
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
