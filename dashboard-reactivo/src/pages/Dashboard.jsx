import { useState } from "react";
import { useNavigate } from "react-router";

export default function Dashboard() {
  const navigate = useNavigate();

  const [tareas, setTareas] = useState([
    { id: 1, texto: "Revisar rutas con React Router" },
    { id: 2, texto: "Probar validación del formulario de Login" }
  ]);
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [errorTarea, setErrorTarea] = useState("");

  const handleCerrarSesion = () => {
    navigate("/login");
  };

  const handleAgregarTarea = (e) => {
    e.preventDefault();
    setErrorTarea("");

    if (nuevaTarea.trim() === "") {
      setErrorTarea("Escribe una tarea antes de agregar.");
      return;
    }

    const tareaObjeto = {
      id: Date.now(),
      texto: nuevaTarea.trim()
    };

    setTareas([...tareas, tareaObjeto]);
    setNuevaTarea("");
  };

  const handleEliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-900">
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-6">Dashboard</h2>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li>Resumen general</li>
            <li>Gestor de tareas</li>
          </ul>
        </div>

        <button
          type="button"
          onClick={handleCerrarSesion}
          className="mt-8 w-full py-2 px-4 rounded bg-red-600 text-white hover:bg-red-700 cursor-pointer"
        >
          Cerrar sesión
        </button>
      </aside>

      <main className="flex-1 p-8">
        <header className="flex items-center justify-between pb-4 mb-6 border-b">
          <h1 className="text-2xl font-bold">Panel Principal</h1>
          <button
            type="button"
            onClick={handleCerrarSesion}
            className="text-sm text-blue-600 hover:underline cursor-pointer"
          >
            Cerrar sesión
          </button>
        </header>

        {/* KPI Dinámico */}
        <div className="mb-6 p-4 bg-white rounded-lg shadow border flex items-center justify-between">
          <span className="text-slate-600 font-medium">Total de tareas registradas</span>
          <span className="text-2xl font-bold text-blue-600">{tareas.length}</span>
        </div>

        {/* Formulario controlado para agregar tareas */}
        <form onSubmit={handleAgregarTarea} className="flex gap-3 mb-2">
          <input
            type="text"
            value={nuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
            placeholder="Escribe una nueva tarea..."
            className="flex-1 bg-white border rounded px-3 py-2"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-600 text-white font-medium hover:bg-blue-700 cursor-pointer"
          >
            Agregar
          </button>
        </form>

        {errorTarea && (
          <p className="text-sm text-red-600 mb-4">{errorTarea}</p>
        )}

        {/* Lista dinámica con eliminar */}
        <ul className="mt-6 space-y-3">
          {tareas.map((tarea) => (
            <li
              key={tarea.id}
              className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border"
            >
              <span>{tarea.texto}</span>
              <button
                type="button"
                onClick={() => handleEliminarTarea(tarea.id)}
                className="px-3 py-1.5 text-sm rounded bg-red-500 text-white hover:bg-red-600 cursor-pointer"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}