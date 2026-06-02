import FormularioCancion from "@/components/FormularioCancion";

export const metadata = {
  title: "MusicApp | Añadir canción",
  description: "Añade una nueva canción a tu biblioteca",
};

export default function Anadir() {
  return (
    <div className="page-shell page-stack">
      <div className="page-header">
        <p className="page-kicker">Biblioteca</p>
        <h1 className="section-title">Añadir canción</h1>
        <p className="page-subtitle">Guarda una nueva canción en tu biblioteca.</p>
      </div>
      <FormularioCancion />
    </div>
  );
}
