import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "MusicLib | Tu biblioteca musical",
  description: "Guarda y descubre tus canciones favoritas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-full bg-zinc-900 text-white">
        {/* Sidebar en desktop / barra superior en móvil */}
        <aside className="
          fixed top-0 left-0 z-50 bg-zinc-800
          w-full h-14 md:w-1/5 md:h-screen
        ">
          <Navbar />
        </aside>

        {/* Contenido — margen superior en móvil, margen izquierdo en desktop */}
        <main className="
          flex flex-col items-center bg-zinc-900
          pt-14 md:pt-0 md:ml-[20%] min-h-screen
        ">
          {children}
        </main>
      </body>
    </html>
  );
}