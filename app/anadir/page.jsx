import FormularioCancion from "@/components/FormularioCancion";

export const metadata = {
  title: "MusicLib | Añadir canción",
  description: "Añade una nueva canción a tu biblioteca",
};

export default function Anadir() {
  return (
    <div className="w-full px-6 py-8 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-white tracking-tight">Añadir canción</h1>
        <p className="text-zinc-400 text-sm">Guarda una nueva canción en tu biblioteca</p>
      </div>
      <FormularioCancion />
    </div>
  );
}