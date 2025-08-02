export const metadata = {
  title: "Contacto | Casa Green",
  description: "Contacta a nuestro equipo de expertos inmobiliarios Casa Green.",
};

const team = [
  {
    name: "Adan López",
    role: "Gerente General",
    phone: "+51 964 502 994",
    email: "adanlopez@casagreen.com",
    image: "/Adan.png",
  },
  {
    name: "Alexis Díaz",
    role: "Asesor Comercial",
    phone: "+51 987 654 321",
    email: "alexis@casagreen.com",
    image: "/alexis.png",
  },
  {
    name: "Cinthya Torres",
    role: "Asesora Inmobiliaria",
    phone: "+51 912 345 678",
    email: "cinthya@casagreen.com",
    image: "/Cinthya.png",
  },
  {
    name: "Fanny Ríos",
    role: "Atención al Cliente",
    phone: "+51 911 223 344",
    email: "fanny@casagreen.com",
    image: "/fanny.png",
  },
  {
    name: "Fernando Castillo",
    role: "Supervisor de Ventas",
    phone: "+51 965 432 198",
    email: "fernando@casagreen.com",
    image: "/fernando.png",
  },
  {
    name: "Geraldine Soto",
    role: "Asesora Comercial",
    phone: "+51 918 888 000",
    email: "geraldine@casagreen.com",
    image: "/geraldine.png",
  },
  {
    name: "Iliana García",
    role: "Atención al Cliente",
    phone: "+51 910 073 199",
    email: "iliana@casagreen.com",
    image: "/iliana.png",
  },
  {
    name: "Janeth Morales",
    role: "Asesora Inmobiliaria",
    phone: "+51 915 555 555",
    email: "janeth@casagreen.com",
    image: "/janeth.png",
  },
  {
    name: "Joel Ramos",
    role: "Administrador",
    phone: "+51 914 444 444",
    email: "joel@casagreen.com",
    image: "/joel.png",
  },
  {
    name: "Julio César",
    role: "Asesor de Ventas",
    phone: "+51 913 333 333",
    email: "julio@casagreen.com",
    image: "/julio.png",
  },
  {
    name: "Rolando Cruz",
    role: "Asesor Comercial",
    phone: "+51 922 444 111",
    email: "rolando@casagreen.com",
    image: "/rolando.png",
  },
  {
    name: "Rosa Méndez",
    role: "Asesora Inmobiliaria",
    phone: "+51 933 222 888",
    email: "rosa@casagreen.com",
    image: "/rosa.png",
  },
  {
    name: "Salvador Loo",
    role: "Supervisor de Ventas",
    phone: "+51 988 888 111",
    email: "salvador@casagreen.com",
    image: "/salvador.png",
  },
  {
    name: "Vidal Pérez",
    role: "Asesor de Ventas",
    phone: "+51 937 801 802",
    email: "vidal@casagreen.com",
    image: "/vidal.png",
  },
];

export default function Contact() {
  return (
    <main className="max-w-7xl mx-auto py-12 px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-8 text-center">Contáctanos</h1>
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {team.map(({ name, role, phone, email, image }) => (
          <div
            key={name}
            className="flex flex-col items-center rounded-2xl bg-white shadow-lg p-6 transition hover:shadow-2xl"
          >
            <img
              src={image}
              alt={name}
              className="w-40 h-56 object-contain mb-4 rounded-xl bg-gray-100"
              draggable={false}
            />
            <h2 className="text-xl font-bold text-green-800">{name}</h2>
            <p className="text-green-700 font-semibold">{role}</p>
            <p className="mt-2 text-gray-700">
              <span className="font-medium">Teléfono:</span> <a href={`tel:${phone.replace(/ /g, "")}`} className="text-green-800 underline">{phone}</a>
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Email:</span> <a href={`mailto:${email}`} className="text-green-800 underline">{email}</a>
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
