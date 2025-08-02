'use client';
import { useState } from "react";

const blogPosts = [
  {
    title: "5 Consejos para Comprar tu Primer Terreno en Perú",
    summary:
      "¿Estás pensando en invertir en tu primer terreno? Descubre los puntos clave que debes considerar antes de tomar una decisión y asegura tu inversión de manera segura y rentable.",
    date: "2025-07-20",
    image: "/blog1.jpg",
    slug: "consejos-comprar-terreno-peru",
    content: (
      <>
        <p>
          Comprar tu primer terreno es una decisión emocionante y trascendental. Aquí te dejamos 5 consejos imprescindibles:
        </p>
        <ol className="list-decimal pl-4 my-2 space-y-1">
          <li><b>Define tu objetivo:</b> ¿Quieres construir tu casa, invertir o emprender?</li>
          <li><b>Verifica la legalidad:</b> Revisa títulos, planos y certificaciones municipales.</li>
          <li><b>Ubicación estratégica:</b> Considera acceso a servicios, vías principales y crecimiento urbano.</li>
          <li><b>Presupuesto realista:</b> Calcula gastos adicionales (notaría, registro, trámites).</li>
          <li><b>Asesórate con expertos:</b> Contar con una inmobiliaria confiable como Casa Green te asegura tranquilidad.</li>
        </ol>
        <p>
          ¡Con Casa Green tu inversión está protegida y guiada por profesionales!
        </p>
      </>
    ),
  },
  {
    title: "¿Por Qué Invertir en Pichanaki? Ventajas del Nuevo Polo Inmobiliario",
    summary:
      "Pichanaki se ha convertido en uno de los destinos más atractivos para la inversión inmobiliaria en la selva central. Descubre qué lo hace tan especial.",
    date: "2025-06-15",
    image: "/blog2.jpg",
    slug: "invertir-pichanaki-peru",
    content: (
      <>
        <p>
          Invertir en Pichanaki es apostar por el futuro de la selva central peruana. Sus ventajas principales:
        </p>
        <ul className="list-disc pl-4 my-2 space-y-1">
          <li>Ubicación privilegiada con conectividad y crecimiento constante.</li>
          <li>Alta demanda de vivienda y terrenos para proyectos agrícolas, comerciales y turísticos.</li>
          <li>Precios aún accesibles con gran potencial de valorización.</li>
          <li>Ambiente saludable, naturaleza exuberante y calidad de vida.</li>
        </ul>
        <p>
          ¡No te quedes fuera del boom inmobiliario en Pichanaki con Casa Green!
        </p>
      </>
    ),
  },
  {
    title: "El Proceso Legal para la Compra de un Lote: Paso a Paso",
    summary:
      "Te explicamos de manera sencilla cómo es el proceso legal de adquisición de un lote, desde la búsqueda hasta la firma del contrato y la inscripción en registros públicos.",
    date: "2025-05-30",
    image: "/blog3.jpg",
    slug: "proceso-legal-compra-lote",
    content: (
      <>
        <p>
          Comprar un lote requiere cumplir ciertos pasos legales importantes:
        </p>
        <ol className="list-decimal pl-4 my-2 space-y-1">
          <li>Revisión de antecedentes y documentos del terreno.</li>
          <li>Firma del contrato de compra-venta ante notario.</li>
          <li>Pago y entrega formal del lote.</li>
          <li>Inscripción en Registros Públicos para garantizar la propiedad.</li>
        </ol>
        <p>
          En Casa Green te acompañamos y asesoramos en todo este proceso legal para tu máxima seguridad.
        </p>
      </>
    ),
  },
];

export default function BlogPage() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-8 text-center">Blog</h1>
      <div className="grid gap-8 md:grid-cols-2">
        {blogPosts.map((post, idx) => (
          <button
            key={post.slug}
            onClick={() => setSelected(idx)}
            className="group block rounded-2xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition text-left focus:outline-none"
          >
            <div className="h-56 w-full overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <span className="block text-green-600 text-xs mb-2">{new Date(post.date).toLocaleDateString("es-PE", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <h2 className="text-2xl font-bold text-green-900 group-hover:text-green-700 mb-2">{post.title}</h2>
              <p className="text-gray-700 text-base">{post.summary}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Pop-up articol complet */}
      {selected !== null && (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center px-2">
          <div className="bg-white max-w-xl w-full rounded-2xl shadow-2xl p-6 md:p-8 relative animate-fadeIn">
            <button
              className="absolute top-3 right-3 text-green-800 hover:text-green-600 text-2xl font-bold"
              aria-label="Cerrar"
              onClick={() => setSelected(null)}
            >×</button>
            <div className="mb-4">
              <img
                src={blogPosts[selected].image}
                alt={blogPosts[selected].title}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <span className="block text-green-600 text-xs mb-2">{new Date(blogPosts[selected].date).toLocaleDateString("es-PE", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              <h2 className="text-3xl font-bold text-green-900 mb-2">{blogPosts[selected].title}</h2>
            </div>
            <div className="text-green-900 text-base leading-relaxed">
              {blogPosts[selected].content}
            </div>
          </div>
        </div>
      )}
      <style>{`
        .animate-fadeIn {
          animation: fadeInBlog 0.28s ease;
        }
        @keyframes fadeInBlog {
          from { transform: scale(0.98) translateY(28px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </main>
  );
}
