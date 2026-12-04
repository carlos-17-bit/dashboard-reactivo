import { Link } from "react-router";

export default function LandingPage() {
  const beneficios = [
    {
      id: 1,
      titulo: "Navegación SPA",
      descripcion: "Cambia entre vistas al instante sin recargar la página."
    },
    {
      id: 2,
      titulo: "Formularios Controlados",
      descripcion: "Validación de datos en tiempo real antes de iniciar sesión."
    },
    {
      id: 3,
      titulo: "Gestión Dinámica",
      descripcion: "Agrega y elimina tareas con actualización inmediata de métricas."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b">
        <Link to="/" className="font-bold text-lg">
          Mi Proyecto SPA
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/quienes-somos" className="hover:underline">
            Quiénes Somos
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Iniciar Sesión
          </Link>
        </nav>
      </header>

      <main className="px-6 py-16 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Bienvenido a la Landing Page</h1>
        <p className="text-slate-600 mb-8">
          Navegación declarativa con React Router conectando vistas informativas, Login y Dashboard.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          {beneficios.map((item) => (
            <div key={item.id} className="p-4 bg-white border rounded-lg shadow-sm">
              <h2 className="font-semibold text-lg mb-2">{item.titulo}</h2>
              <p className="text-sm text-slate-600">{item.descripcion}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="flex items-center justify-between px-6 py-4 bg-white border-t text-sm text-slate-600">
        <span>© {new Date().getFullYear()} Proyecto React Router</span>
        <div className="flex items-center gap-6">
          <Link to="/terminos" className="hover:underline">
            Términos
          </Link>
          <Link to="/condiciones" className="hover:underline">
            Condiciones
          </Link>
        </div>
      </footer>
    </div>
  );
}