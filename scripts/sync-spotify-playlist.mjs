// Pulls the public Spotify playlist into the project.
// Track metadata, durations and previews come from Spotify's embed page;
// cover art comes from each track's oEmbed thumbnail (downloaded locally).
//
// Usage: npm run sync:music

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const PLAYLIST_ID = "24XzSwbECrMqf6xNl2Vn6S";
const PLAYLIST_URL = `https://open.spotify.com/playlist/${PLAYLIST_ID}`;
const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_JSON = path.join(ROOT, "src", "data", "spotify-playlist.json");
const OUT_COVERS = path.join(ROOT, "public", "media", "music");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36";

const get = async (url, asJson = false) => {
  const res = await fetch(url, {
    headers: { "user-agent": UA, "accept-language": "en" },
  });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return asJson ? res.json() : res.text();
};

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      out[index] = await fn(items[index], index);
    }
  });
  await Promise.all(workers);
  return out;
}

const html = await get(`https://open.spotify.com/embed/playlist/${PLAYLIST_ID}`);
const match = html.match(
  /<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/
);
if (!match) throw new Error("Could not find the playlist payload");

const data = JSON.parse(match[1]);
const entity = data.props?.pageProps?.state?.data?.entity;
if (!entity?.trackList) throw new Error("Could not find trackList");

const raw = entity.trackList.filter(
  (t) => t.entityType === "track" && t.uri?.startsWith("spotify:track:")
);

await mkdir(OUT_COVERS, { recursive: true });

let done = 0;
const tracks = await mapLimit(raw, 5, async (t) => {
  const id = t.uri.split(":").pop();
  let cover = null;

  try {
    const meta = await get(
      `https://open.spotify.com/oembed?url=${encodeURIComponent(
        `https://open.spotify.com/track/${id}`
      )}`,
      true
    );
    if (meta.thumbnail_url) {
      const image = await fetch(meta.thumbnail_url, {
        headers: { "user-agent": UA },
      });
      if (image.ok) {
        const file = `${id}.jpg`;
        await writeFile(
          path.join(OUT_COVERS, file),
          Buffer.from(await image.arrayBuffer())
        );
        cover = `/media/music/${file}`;
      }
    }
  } catch {
    // A missing cover falls back to the printed sleeve in the widget.
  }

  done++;
  if (done % 10 === 0) console.log(`  covers ${done}/${raw.length}`);

  return {
    id,
    title: t.title,
    artist: t.subtitle,
    duration: t.duration,
    preview: t.audioPreview?.url ?? null,
    cover,
  };
});

const playlist = {
  id: PLAYLIST_ID,
  url: PLAYLIST_URL,
  name: entity.name ?? entity.title ?? "Where chill lives",
  cover: null,
};

await mkdir(path.dirname(OUT_JSON), { recursive: true });
await writeFile(OUT_JSON, JSON.stringify({ playlist, tracks }, null, 2) + "\n");

console.log(
  `Wrote ${tracks.length} tracks (${tracks.filter((t) => t.cover).length} covers) to ${path.relative(ROOT, OUT_JSON)}`
);
