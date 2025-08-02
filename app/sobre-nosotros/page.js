export const metadata = {
  title: "Sobre Nosotros | Casa Green",
  description: "Conoce al equipo de Casa Green. Expertos en proyectos inmobiliarios y venta de terrenos en Perú.",
};

export default function About() {
  return (
    <main className="flex flex-col min-h-[80vh]">
      <div className="relative w-full h-[420px] md:h-[500px] overflow-hidden">
        <img
          src="/grupal.jpg"
          alt="Equipo Casa Green"
          className="object-cover w-full h-full brightness-75"
        />
        <div className="absolute inset-0 bg-green-900/30" />
      </div>
      <section className="max-w-3xl mx-auto -mt-8 bg-white/95 shadow-xl rounded-2xl p-8 md:p-12 mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-4 text-center">Sobre Nosotros</h1>
        <p className="text-green-900 text-lg md:text-xl mb-4 text-justify">
          En Casa Green, somos mucho más que una empresa inmobiliaria; somos tu socio estratégico en la construcción de sueños y desarrollo de proyectos de vida en Perú. Nuestro equipo, formado por profesionales altamente calificados y apasionados, trabaja cada día con el objetivo de ofrecerte la mejor experiencia en la compra de terrenos y la inversión inmobiliaria. Nos enorgullece acompañar a cada cliente en su viaje hacia la propiedad ideal, brindando asesoría personalizada, transparencia y seguridad en cada paso del proceso.
        </p>
        <p className="text-green-900 text-lg md:text-xl mb-4 text-justify">
          Casa Green nace de la visión de transformar espacios en hogares, comunidades y oportunidades de crecimiento. Entendemos que la adquisición de un terreno es una de las decisiones más importantes de tu vida, por eso te ofrecemos un portafolio selecto de lotes y proyectos urbanísticos, adaptados a diferentes necesidades y presupuestos. Nuestro compromiso es garantizarte una inversión segura, respaldada por nuestra experiencia, legalidad y profundo conocimiento del mercado local.
        </p>
        <p className="text-green-900 text-lg md:text-xl text-justify">
          Únete a la familia Casa Green y descubre la diferencia de trabajar con un equipo humano, dedicado y cercano, que prioriza tu tranquilidad y satisfacción. Ya sea que busques construir tu hogar, expandir tu patrimonio o emprender un nuevo proyecto, en Casa Green encontrarás la confianza y el respaldo que mereces. Contáctanos hoy y da el primer paso hacia un futuro más verde, seguro y próspero. <span className="font-semibold text-green-700">¡En Casa Green, tu proyecto comienza con nosotros!</span>
        </p>
      </section>
    </main>
  );
}
