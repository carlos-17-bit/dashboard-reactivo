import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <p className="text-5xl font-bold text-slate-400 mb-2">404</p>
      <h1 className="text-2xl font-bold mb-2">Página no encontrada</h1>
      <p className="text-slate-600 mb-6">
        La ruta que intentaste visitar no existe en este proyecto.
      </p>
      <Link to="/" className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">
        ← Volver al inicio
      </Link>
    </div>
  );
}