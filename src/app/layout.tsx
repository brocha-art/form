import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brocha – Lista de espera",
  description: "Regístrate en la lista de espera de Brocha",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-white min-h-screen">{children}</body>
    </html>
  );
}
