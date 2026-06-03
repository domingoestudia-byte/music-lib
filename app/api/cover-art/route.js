const MUSICBRAINZ_SEARCH = "https://musicbrainz.org/ws/2/release"

/**
 * Busca carátulas usando Cover Art Archive
 * Requiere: artist, album
 */
export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const artista = searchParams.get("artist")?.trim()
  const album = searchParams.get("album")?.trim()

  if (!artista || !album) {
    return Response.json({ imageUrl: null }, { status: 400 })
  }

  try {
    // 1. Buscar el release en MusicBrainz
    const query = `artist:"${artista}" AND release:"${album}"`
    const params = new URLSearchParams({
      query,
      fmt: "json",
      limit: "1"
    })

    const mbRes = await fetch(`${MUSICBRAINZ_SEARCH}?${params.toString()}`, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "MusicApp/1.0"
      }
    })

    if (!mbRes.ok) {
      console.log("MusicBrainz no encontró el álbum")
      return Response.json({ imageUrl: null })
    }

    const mbData = await mbRes.json()
    
    if (!mbData.releases || mbData.releases.length === 0) {
      console.log("No hay releases en MusicBrainz")
      return Response.json({ imageUrl: null })
    }

    const releaseId = mbData.releases[0].id

    // 2. Obtener carátula de Cover Art Archive
    const coverUrl = `https://coverartarchive.org/release/${releaseId}/front-250.jpg`
    
    // Verificar que la imagen existe
    const imgRes = await fetch(coverUrl, { method: "HEAD" })

    if (imgRes.ok) {
      return Response.json({ imageUrl: coverUrl })
    }

    // Si no hay front, intentar con cualquier arte
    const anyArtUrl = `https://coverartarchive.org/release/${releaseId}/front.jpg`
    const anyRes = await fetch(anyArtUrl, { method: "HEAD" })

    if (anyRes.ok) {
      return Response.json({ imageUrl: anyArtUrl })
    }

    return Response.json({ imageUrl: null })

  } catch (error) {
    console.error("Cover Art API error:", error)
    return Response.json({ imageUrl: null })
  }
}
