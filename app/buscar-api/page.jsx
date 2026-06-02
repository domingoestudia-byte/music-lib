import BuscadorApi from "@/components/api/BuscadorApi";

export const metadata = {
  title: "MusicApp | Buscar en MusicBrainz",
  description: "Busca canciones en MusicBrainz y añádelas a tu biblioteca",
};

export default function BuscarApiPage() {
  return (
    <div className="page-shell page-stack">
      <div className="page-header">
        <p className="page-kicker">MusicBrainz</p>
        <h1 className="section-title">Buscar canciones</h1>
        <p className="page-subtitle">Busca canciones por título o artista y añádelas a tu biblioteca.</p>
      </div>
      <BuscadorApi />
    </div>
  );
}
