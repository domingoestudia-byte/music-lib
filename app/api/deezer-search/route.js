const DEEZER_URL = "https://api.deezer.com/search"

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const termino = searchParams.get("term")?.trim()

  if (!termino) {
    return Response.json({ data: [] })
  }

  const params = new URLSearchParams({
    q: termino,
    limit: "20",
  })

  try {
    const res = await fetch(`${DEEZER_URL}?${params.toString()}`, {
      headers: {
        Accept: "application/json",
      },
    })

    if (!res.ok) {
      throw new Error(`Deezer responded with ${res.status}`)
    }

    const data = await res.json()
    return Response.json(data)
  } catch (error) {
    console.error("Deezer search API error:", error)
    return Response.json({ data: [] }, { status: 500 })
  }
}
