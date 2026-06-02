import ContenedorArtistas from "@/components/ContenedorArtistas";

export const metadata = {
  title: "MusicApp | Artistas",
  description: "Busca artistas en MusicBrainz desde MusicApp",
};

export default function ArtistasPage() {
  return (
    <div className="page-shell page-stack">
      <div className="page-header">
        <p className="page-kicker">MusicBrainz</p>
        <h1 className="section-title">Artistas</h1>
        <p className="page-subtitle">
          Busca artistas, carga grabaciones y añade canciones a tu biblioteca.
        </p>
      </div>
      <ContenedorArtistas />
    </div>
  );
}
