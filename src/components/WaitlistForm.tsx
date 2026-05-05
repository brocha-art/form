"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BrochaLogo from "./BrochaLogo";
import { getSupabase } from "@/lib/supabase";

const CATEGORIAS = ["Artista", "Coleccionista", "Aprendiz"] as const;
type Categoria = (typeof CATEGORIAS)[number];

export default function WaitlistForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
  });
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function toggleCategoria(cat: Categoria) {
    setCategorias((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.nombre || !form.email) {
      setError("El nombre y el email son obligatorios.");
      return;
    }

    setLoading(true);
    const { error: dbError } = await getSupabase().from("waitlist").insert([
      {
        nombre: form.nombre,
        apellido: form.apellido,
        email: form.email,
        telefono: form.telefono,
        categorias,
      },
    ]);
    setLoading(false);

    if (dbError) {
      if (dbError.code === "23505") {
        setError("Este email ya está registrado.");
      } else {
        setError("Ocurrió un error. Inténtalo de nuevo.");
      }
      return;
    }

    router.push("/gracias");
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 py-5">
        <BrochaLogo />
      </header>

      {/* Form container */}
      <main className="flex justify-center px-4 pb-16">
        <div className="w-full max-w-[420px]">
          {/* Back link */}
          <button
            type="button"
            onClick={() => router.back()}
            className="flex items-center gap-1 text-sm text-gray-500 mb-6 hover:text-gray-700 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 12L6 8L10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Volver
          </button>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Formulario lista de espera
          </h1>
          <p className="text-sm text-gray-500 text-center mb-8 leading-relaxed">
            ¡Gracias por tu interés! vamos registrar tu solicitud, accederás a
            una lista de espera y pronto tendrás noticias de nosotros.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Nombre */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="7"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                type="text"
                name="nombre"
                placeholder="Nombre:"
                value={form.nombre}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#7B42CC] focus:ring-1 focus:ring-[#7B42CC] transition"
              />
            </div>

            {/* Apellido */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="7"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                type="text"
                name="apellido"
                placeholder="Apellido"
                value={form.apellido}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#7B42CC] focus:ring-1 focus:ring-[#7B42CC] transition"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="2"
                    y="4"
                    width="20"
                    height="16"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M2 7l10 7 10-7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <input
                type="email"
                name="email"
                placeholder="Email*:"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#7B42CC] focus:ring-1 focus:ring-[#7B42CC] transition"
              />
            </div>

            {/* Phone */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden focus-within:border-[#7B42CC] focus-within:ring-1 focus-within:ring-[#7B42CC] transition">
              <div className="flex items-center gap-1.5 px-3 border-r border-gray-300 bg-white shrink-0">
                {/* Peru flag */}
                <svg width="22" height="15" viewBox="0 0 22 15" fill="none">
                  <rect x="0" y="0" width="7.33" height="15" fill="#D91023" />
                  <rect x="7.33" y="0" width="7.33" height="15" fill="white" />
                  <rect x="14.67" y="0" width="7.33" height="15" fill="#D91023" />
                </svg>
                <span className="text-sm text-gray-600 font-medium">+51</span>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 4l3 3 3-3" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <input
                type="tel"
                name="telefono"
                placeholder="Ejem. 983 657 383"
                value={form.telefono}
                onChange={handleChange}
                className="flex-1 px-3 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none bg-white"
              />
            </div>

            {/* Categories */}
            <div className="mt-2">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Selecciona las categorías con las que te identifiques:
              </p>
              <div className="flex flex-col gap-2.5">
                {CATEGORIAS.map((cat) => (
                  <label
                    key={cat}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      onClick={() => toggleCategoria(cat)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                        categorias.includes(cat)
                          ? "bg-[#7B42CC] border-[#7B42CC]"
                          : "border-gray-300 bg-white group-hover:border-[#7B42CC]"
                      }`}
                    >
                      {categorias.includes(cat) && (
                        <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                          <path
                            d="M1 4l3 3 6-6"
                            stroke="white"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={categorias.includes(cat)}
                      onChange={() => toggleCategoria(cat)}
                    />
                    <span className="text-sm text-gray-700">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-lg text-white font-semibold text-sm mt-2 transition-opacity disabled:opacity-60"
              style={{ backgroundColor: "#7B42CC" }}
            >
              {loading ? "Enviando..." : "Enviar"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
