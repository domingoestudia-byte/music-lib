import BuscadorPreview from "@/components/api/BuscadorPreview";

export const metadata = {
  title: "MusicApp | Buscar con audio",
  description: "Busca canciones con audio preview y añádelas a tu biblioteca",
};

export default function BuscarPreviewsPage() {
  return (
    <div className="page-shell page-stack">
      <div className="page-header">
        <p className="page-kicker">Deezer</p>
        <h1 className="section-title">Buscar con audio</h1>
        <p className="page-subtitle">Encuentra canciones, reproduce previews gratis y guarda tus favoritas.</p>
      </div>
      <BuscadorPreview />
    </div>
  );
}
