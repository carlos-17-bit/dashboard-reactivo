import { Link } from "react-router";

export default function Condiciones() {
  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline inline-block mb-6">
        ← Volver al inicio
      </Link>
      <h1 className="text-2xl font-bold mb-3">Condiciones del Servicio</h1>
      <p className="text-slate-700">
        El acceso al Dashboard en esta etapa es demostrativo y no realiza validación de credenciales.
      </p>
    </div>
  );
}