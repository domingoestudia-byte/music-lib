import "./globals.css";
import Navbar from "@/components/Navbar";
import { Space_Grotesk, Outfit } from "next/font/google";

// Space Grotesk para títulos y elementos destacados (estética futurista/premium)
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// Outfit para el cuerpo de texto (limpio, geométrico y moderno)
const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata = {
  title: "MusicApp | Tu biblioteca musical",
  description: "Guarda y descubre tus canciones favoritas en MusicApp",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${outfit.variable}`}>
      <body>
        <aside className="app-sidebar">
          <Navbar />
        </aside>
        <main className="app-main">{children}</main>
      </body>
    </html>
  );
}
