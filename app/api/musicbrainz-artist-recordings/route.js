const MUSICBRAINZ_RECORDING_URL = "https://musicbrainz.org/ws/2/recording"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const artistId = searchParams.get("artistId")?.trim()

  if (!artistId) {
    return Response.json({ recordings: [] }, { status: 400 })
  }

  const params = new URLSearchParams({
    artist: artistId,
    fmt: "json",
    limit: "25",
    inc: "artist-credits+tags",
  })

  try {
    const res = await fetch(`${MUSICBRAINZ_RECORDING_URL}?${params.toString()}`, {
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
    console.error("MusicBrainz recording search error:", error)
    return Response.json({ recordings: [] }, { status: 500 })
  }
}
