import ContenedorCancionesFavs from "@/components/ContenedorCancionesFavs";

export const metadata = {
  title: "MusicApp | Favoritas",
  description: "Tus canciones favoritas",
};

export default function Favoritos() {
  return (
    <div className="page-shell page-stack">
      <div className="page-header">
        <p className="page-kicker">Colección</p>
        <h1 className="section-title">Canciones favoritas</h1>
        <p className="page-subtitle">Tus canciones marcadas como favoritas.</p>
      </div>
      <ContenedorCancionesFavs />
    </div>
  );
}
