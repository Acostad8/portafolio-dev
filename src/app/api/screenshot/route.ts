import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const url = searchParams.get("url")
  if (!url) return NextResponse.json({ error: "Missing url" }, { status: 400 })

  try {
    const res = await fetch(
      `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false`,
      { next: { revalidate: 86400 } }
    )
    const data = await res.json()
    const screenshotUrl = data?.data?.screenshot?.url
    if (!screenshotUrl) return NextResponse.json({ error: "No screenshot available" }, { status: 502 })

    const imgRes = await fetch(screenshotUrl)
    const buffer = await imgRes.arrayBuffer()

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": imgRes.headers.get("content-type") || "image/png",
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    })
  } catch {
    return NextResponse.json({ error: "Failed to capture screenshot" }, { status: 500 })
  }
}
