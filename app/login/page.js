export const metadata = {
  title: "Iniciar Sesión | Casa Green",
  description: "Accede a tu cuenta de Casa Green.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-green-50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-green-800 mb-4 text-center">
          Iniciar Sesión
        </h1>
        <form className="flex flex-col gap-5">
          <div>
            <label className="block text-green-900 font-semibold mb-1">DNI o Email</label>
            <input
              type="text"
              required
              className="w-full px-4 py-2 rounded-lg border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-600"
              placeholder="Ingresa tu DNI o correo"
            />
          </div>
          <div>
            <label className="block text-green-900 font-semibold mb-1">Contraseña</label>
            <input
              type="password"
              required
              className="w-full px-4 py-2 rounded-lg border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-600"
              placeholder="Ingresa tu contraseña"
            />
          </div>
          <button
            type="submit"
            className="w-full mt-2 bg-green-700 text-white font-bold py-2 rounded-lg hover:bg-green-800 transition"
          >
            Entrar
          </button>
        </form>
        <div className="mt-6 text-center">
          <span className="text-sm text-gray-700">
            ¿No tienes una cuenta?{" "}
            <a href="/register" className="text-green-700 font-semibold underline hover:text-green-900">
              Crear Cuenta
            </a>
          </span>
        </div>
      </div>
    </main>
  );
}
