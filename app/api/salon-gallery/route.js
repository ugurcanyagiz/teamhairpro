// Instagram Login token for the salon's professional account. Never forward
// Graph paging URLs (which may include credentials) to the client.
export async function GET(request) {
  const token = process.env.TEAMHAIRPRO_INSTAGRAM_TOKEN
  if (!token) return new Response(null, { status: 204 })
  const after = new URL(request.url).searchParams.get('after')
  if (after && !/^[A-Za-z0-9_.~+/=-]{1,2048}$/.test(after)) {
    return new Response(null, { status: 400 })
  }
  const url = new URL('https://graph.instagram.com/me/media')
  url.searchParams.set('fields', 'id,username,media_type,media_url,thumbnail_url,caption,permalink,children{id,media_type,media_url,thumbnail_url}')
  url.searchParams.set('limit', '12')
  if (after) url.searchParams.set('after', after)
  function asset(item) {
    return {
      src: item.media_url,
      video: item.media_type === 'VIDEO',
      poster: item.thumbnail_url
    }
  }
  try {
    const response = await fetch(url, {
      headers: { Authorization: 'Bearer ' + token },
      cache: 'no-store',
      signal: AbortSignal.timeout(7000)
    })
    if (!response.ok) throw new Error()
    const { data, paging } = await response.json()
    const posts = data.map(item => {
      if (item.username?.toLowerCase() !== 'teamhairpro') throw new Error()
      return {
        id: item.id, caption: item.caption, href: item.permalink,
        assets: (item.children?.data || [item]).map(asset).filter(media => media.src)
      }
    })
    return Response.json({
      posts, next: paging?.next ? paging.cursors?.after : null
    }, { headers: { 'Vercel-CDN-Cache-Control': 'public, s-maxage=300' } })
  } catch {
    return new Response(null, { status: 502 })
  }
}
