const MUSICBRAINZ_ARTIST_URL = "https://musicbrainz.org/ws/2/artist"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")?.trim()

  if (!id) {
    return Response.json({ artist: null }, { status: 400 })
  }

  const params = new URLSearchParams({
    fmt: "json",
    inc: "aliases+tags+releases+url-rels",
  })

  try {
    const res = await fetch(`${MUSICBRAINZ_ARTIST_URL}/${id}?${params.toString()}`, {
      headers: {
        Accept: "application/json",
        "User-Agent": "MusicApp/1.0 (https://example.com)",
      },
    })

    if (!res.ok) {
      throw new Error(`MusicBrainz responded with ${res.status}`)
    }

    const data = await res.json()
    return Response.json({ artist: data })
  } catch (error) {
    console.error("MusicBrainz artist detail API error:", error)
    return Response.json({ artist: null }, { status: 500 })
  }
}
