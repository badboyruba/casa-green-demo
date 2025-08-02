export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-100 to-white">
      <img src="/logo-casa-green.png" alt="Logo de Casa Green" className="w-48 mb-6 drop-shadow-lg" />
      <h1 className="text-4xl font-bold text-green-800 mb-2">Casa Green</h1>
      <h2 className="text-xl text-green-700 mb-4">Constructora e Inmobiliaria</h2>
      <p className="text-green-900 text-center mb-8 max-w-lg">
        Bienvenido a Casa Green, tu mejor opción para comprar terrenos y desarrollar tus proyectos inmobiliarios en Perú. Atención personalizada, asesoría profesional y confianza para tu inversión.
      </p>
      <button className="px-6 py-3 rounded-full bg-green-700 hover:bg-green-800 text-white font-semibold shadow-lg transition">
        Ver nuestros proyectos
      </button>
    </main>
  );
}
