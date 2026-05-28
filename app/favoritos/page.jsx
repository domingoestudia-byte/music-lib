import ContenedorCancionesFavs from "@/components/ContenedorCancionesFavs";

export const metadata = {
  title: "MusicLib | Favoritas",
  description: "Tus canciones favoritas",
};

export default function Favoritos() {
  return (
    <div className="w-full px-6 py-8 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-white tracking-tight">Canciones Favoritas</h1>
        <p className="text-zinc-400 text-sm">Tus canciones marcadas con ❤️</p>
      </div>
      <ContenedorCancionesFavs />
    </div>
  );
}