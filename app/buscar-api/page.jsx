import BuscadorApi from "@/components/api/BuscadorApi";

export const metadata = {
  title: "MusicLib | Buscar en iTunes",
  description: "Busca canciones en iTunes y añádelas a tu biblioteca",
};

export default function BuscarApiPage() {
  return (
    <div className="w-full px-6 py-8 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-white tracking-tight">Buscar canciones</h1>
        <p className="text-zinc-400 text-sm">Busca en iTunes y añade a tu biblioteca</p>
      </div>
      <BuscadorApi />
    </div>
  );
}
