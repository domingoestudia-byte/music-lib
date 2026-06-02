const MUSICBRAINZ_ARTIST_URL = "https://musicbrainz.org/ws/2/artist"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const termino = searchParams.get("term")?.trim()

  if (!termino) {
    return Response.json({ artists: [] })
  }

  const params = new URLSearchParams({
    query: termino,
    fmt: "json",
    limit: "25",
  })

  try {
    const res = await fetch(`${MUSICBRAINZ_ARTIST_URL}?${params.toString()}`, {
      headers: {
        Accept: "application/json",
        "User-Agent": "MusicApp/1.0 (https://example.com)",
      },
    })

    if (!res.ok) {
      throw new Error(`MusicBrainz responded with ${res.status}`)
    }

    const data = await res.json()
    return Response.json(data)
  } catch (error) {
    console.error("MusicBrainz artist API error:", error)
    return Response.json({ artists: [] }, { status: 500 })
  }
}
