const YT_BASE = 'https://www.googleapis.com/youtube/v3'

/**
 * Fetch channel stats + snippet from YouTube Data API v3
 * @returns {{ yt, channelTitle, thumbnail } | { error: string } | null}
 */
export async function fetchYTChannel(channelId, apiKey) {
  if (!channelId || !apiKey) return null
  try {
    const res = await fetch(
      `${YT_BASE}/channels?part=statistics,snippet&id=${channelId}&key=${apiKey}`
    )
    const data = await res.json()
    if (data.error) return { error: data.error.message }
    const ch = data.items?.[0]
    if (!ch) return { error: 'チャンネルが見つかりません' }
    return {
      yt: parseInt(ch.statistics.subscriberCount) || 0,
      channelTitle: ch.snippet.title,
      thumbnail: ch.snippet.thumbnails?.default?.url ?? null,
    }
  } catch (e) {
    return { error: e.message }
  }
}

/**
 * Fetch the most recent uploaded video for a channel
 * @returns {{ videoId, title, publishedAt, thumbnail } | null}
 */
export async function fetchLatestVideo(channelId, apiKey) {
  if (!channelId || !apiKey) return null
  try {
    const res = await fetch(
      `${YT_BASE}/search?part=snippet&channelId=${channelId}&order=date&maxResults=1&type=video&key=${apiKey}`
    )
    const data = await res.json()
    if (data.error) return null
    const item = data.items?.[0]
    if (!item) return null
    return {
      videoId:     item.id.videoId,
      title:       item.snippet.title,
      publishedAt: item.snippet.publishedAt,
      thumbnail:   item.snippet.thumbnails?.medium?.url ?? null,
    }
  } catch {
    return null
  }
}

/**
 * Fetch both channel stats and latest video in one call
 */
export async function fetchYTData(channelId, apiKey) {
  const [ch, vid] = await Promise.all([
    fetchYTChannel(channelId, apiKey),
    fetchLatestVideo(channelId, apiKey),
  ])
  return { channel: ch, video: vid }
}
