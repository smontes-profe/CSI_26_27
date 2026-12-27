import { useState } from "react";

function App() {
  const [cantidad, setCantidad] = useState(0);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-sm w-full border border-slate-200">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Contador
        </h2>

        <p className="text-6xl font-bold text-slate-800 my-6 tabular-nums">
          {cantidad}
        </p>

        <div className="flex gap-3 justify-center">
          <button
            type="button"
            onClick={() => setCantidad(cantidad - 1)}
            className="px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 active:scale-95 text-white font-medium transition cursor-pointer"
          >
            - Restar
          </button>

          <button
            type="button"
            onClick={() => setCantidad(0)}
            className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 active:scale-95 text-slate-700 font-medium transition cursor-pointer"
          >
            Reiniciar
          </button>

          <button
            type="button"
            onClick={() => setCantidad(cantidad + 1)}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-medium transition cursor-pointer"
          >
            + Sumar
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
