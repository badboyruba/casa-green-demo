"use client";

import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    dni: "",
    address: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    console.log("Datos de la cuenta creada:", form);
    alert("¡Cuenta creada exitosamente! (Demo)");
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full mt-12">
        <h1 className="text-2xl font-bold text-green-800 mb-6 text-center">
          Crear nueva cuenta
        </h1>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Nombre completo"
            value={form.name}
            onChange={handleChange}
            className="p-3 rounded-lg border border-green-300 focus:border-green-700 focus:outline-none"
            required
          />
          <input
            name="dni"
            type="text"
            placeholder="DNI"
            value={form.dni}
            onChange={handleChange}
            className="p-3 rounded-lg border border-green-300 focus:border-green-700 focus:outline-none"
            required
          />
          <input
            name="address"
            type="text"
            placeholder="Dirección"
            value={form.address}
            onChange={handleChange}
            className="p-3 rounded-lg border border-green-300 focus:border-green-700 focus:outline-none"
            required
          />
          <input
            name="phone"
            type="tel"
            placeholder="Teléfono"
            value={form.phone}
            onChange={handleChange}
            className="p-3 rounded-lg border border-green-300 focus:border-green-700 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Crear cuenta
          </button>
        </form>
        {submitted && (
          <div className="mt-4 p-4 bg-green-100 rounded-lg text-green-700 text-center font-semibold">
            ¡Cuenta creada exitosamente! (Demo)
          </div>
        )}
      </div>
    </main>
  );
}
