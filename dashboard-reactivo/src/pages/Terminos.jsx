import { Link } from "react-router";

export default function Terminos() {
  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline inline-block mb-6">
        ← Volver al inicio
      </Link>
      <h1 className="text-2xl font-bold mb-3">Términos de Uso</h1>
      <p className="text-slate-700">
        Esta aplicación forma parte de una práctica de laboratorio sobre navegación en Single Page Application (SPA).
      </p>
    </div>
  );
}