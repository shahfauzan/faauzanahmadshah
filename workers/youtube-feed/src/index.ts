interface Env {
  YOUTUBE_API_KEY: string;
  CREATOR_YOUTUBE_CHANNEL_ID: string;
  FARM_FAMILY_YOUTUBE_CHANNEL_ID: string;
  PORTFOLIO_ORIGIN?: string;
}

type Channel = {
  id: string;
  snippet: { title: string; description: string; thumbnails?: Record<string, { url: string }> };
  contentDetails: { relatedPlaylists: { uploads: string } };
  statistics?: { subscriberCount?: string; videoCount?: string };
};

type Video = {
  id: string;
  snippet: { channelId: string; title: string; description: string; publishedAt: string; thumbnails?: Record<string, { url: string }> };
};

const apiBase = 'https://www.googleapis.com/youtube/v3';
const cacheSeconds = 300;

function json(data: unknown, status = 200, origin = '*', cache = false): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Accept',
      'Cache-Control': cache ? `public, max-age=${cacheSeconds}, s-maxage=${cacheSeconds}` : 'no-store',
      'Vary': 'Origin',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function pickThumbnail(thumbnails?: Record<string, { url: string }>): string {
  return thumbnails?.maxres?.url ?? thumbnails?.standard?.url ?? thumbnails?.high?.url ?? thumbnails?.medium?.url ?? thumbnails?.default?.url ?? '';
}

async function youtube<T>(resource: string, params: Record<string, string>, key: string): Promise<T> {
  const url = new URL(`${apiBase}/${resource}`);
  for (const [name, value] of Object.entries(params)) url.searchParams.set(name, value);
  url.searchParams.set('key', key);
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`YouTube API returned ${response.status}`);
  return (await response.json()) as T;
}

async function getFeed(channelId: string, key: string) {
  const channelData = await youtube<{ items?: Channel[] }>('channels', {
    part: 'snippet,contentDetails,statistics',
    id: channelId,
  }, key);
  const channel = channelData.items?.[0];
  if (!channel || channel.id !== channelId) throw new Error('Configured YouTube channel was not found.');

  const uploadsId = channel.contentDetails?.relatedPlaylists?.uploads;
  const playlistData = uploadsId
    ? await youtube<{ items?: Array<{ snippet: { resourceId?: { videoId?: string } } }> }>('playlistItems', {
        part: 'snippet',
        playlistId: uploadsId,
        maxResults: '12',
      }, key)
    : { items: [] };
  const videoIds = (playlistData.items ?? [])
    .map((item) => item.snippet.resourceId?.videoId)
    .filter((id): id is string => Boolean(id));
  const videoData = videoIds.length
    ? await youtube<{ items?: Video[] }>('videos', { part: 'snippet', id: videoIds.join(',') }, key)
    : { items: [] };

  const videosById = new Map((videoData.items ?? []).map((video) => [video.id, video]));
  const videos = videoIds
    .map((id) => videosById.get(id))
    .filter((video): video is Video => Boolean(video && video.snippet.channelId === channelId))
    .map((video) => ({
      id: video.id,
      title: video.snippet.title,
      description: video.snippet.description,
      publishedAt: video.snippet.publishedAt,
      thumbnailUrl: pickThumbnail(video.snippet.thumbnails),
      watchUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`,
    }));

  return {
    channel: {
      id: channel.id,
      title: channel.snippet.title,
      description: channel.snippet.description,
      thumbnailUrl: pickThumbnail(channel.snippet.thumbnails),
      ...(channel.statistics?.subscriberCount ? { subscriberCount: Number(channel.statistics.subscriberCount) } : {}),
      ...(channel.statistics?.videoCount ? { videoCount: Number(channel.statistics.videoCount) } : {}),
    },
    videos,
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = env.PORTFOLIO_ORIGIN || '*';
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Accept',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    } });
    if (request.method !== 'GET') return json({ error: 'Method not allowed.' }, 405, origin);

    const brand = url.pathname.match(/^\/api\/youtube\/(creator|farm-family)$/)?.[1];
    if (!brand) return json({ error: 'Feed not found.' }, 404, origin);
    const channelId = brand === 'creator' ? env.CREATOR_YOUTUBE_CHANNEL_ID : env.FARM_FAMILY_YOUTUBE_CHANNEL_ID;
    if (!env.YOUTUBE_API_KEY || !channelId) return json({ error: 'YouTube feed configuration is incomplete.' }, 503, origin);
    if (!/^UC[A-Za-z0-9_-]{22}$/.test(channelId)) return json({ error: 'Configured channel ID is invalid.' }, 503, origin);

    const cache = caches.default;
    const cacheKey = new Request(`${url.origin}${url.pathname}`, { method: 'GET' });
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
    try {
      const payload = await getFeed(channelId, env.YOUTUBE_API_KEY);
      const response = json(payload, 200, origin, true);
      await cache.put(cacheKey, response.clone());
      return response;
    } catch {
      return json({ error: 'Unable to retrieve public YouTube channel content right now.' }, 502, origin);
    }
  },
} satisfies ExportedHandler<Env>;
