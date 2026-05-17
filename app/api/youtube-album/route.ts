import { NextResponse } from "next/server";

import {
  BHOLENATH_CHANNEL_ID,
  MERE_PITA_PLAYLIST_ID,
  SAFE_FALLBACK_ALBUM_SONGS,
  WRONG_BLOCKED_VIDEO_IDS,
  normalizePlaylistItem,
  type YouTubePlaylistItem,
} from "../../../src/lib/youtubeAlbum";

type YouTubePlaylistResponse = {
  items?: YouTubePlaylistItem[];
};

export const dynamic = "force-dynamic";

function fallbackResponse(reason: string) {
  return NextResponse.json({
    songs: SAFE_FALLBACK_ALBUM_SONGS,
    source: "fallback",
    reason,
  });
}

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return fallbackResponse("missing_api_key");
  }

  const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
  url.searchParams.set("part", "snippet,contentDetails");
  url.searchParams.set("maxResults", "50");
  url.searchParams.set("playlistId", MERE_PITA_PLAYLIST_ID);
  url.searchParams.set("key", apiKey);

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });

    if (!response.ok) {
      throw new Error(`YouTube playlistItems request failed with ${response.status}`);
    }

    const payload = (await response.json()) as YouTubePlaylistResponse;
    const songs = (payload.items ?? [])
      .map((item) => {
        const videoId = item.contentDetails?.videoId ?? "";
        const playlistChannelId = item.snippet?.channelId;
        const videoOwnerChannelId = item.snippet?.videoOwnerChannelId;

        if (WRONG_BLOCKED_VIDEO_IDS.includes(videoId)) {
          console.error("Blocked wrong Track 12 video:", videoId);
          return null;
        }

        if (
          playlistChannelId !== BHOLENATH_CHANNEL_ID ||
          (videoOwnerChannelId && videoOwnerChannelId !== BHOLENATH_CHANNEL_ID)
        ) {
          console.error("Rejected non-official Bholenath Productions video:", item);
          return null;
        }

        return normalizePlaylistItem(item);
      })
      .filter((song): song is NonNullable<typeof song> => Boolean(song))
      .sort((a, b) => a.trackNo - b.trackNo);

    if (!songs.length) {
      return fallbackResponse("no_valid_playlist_items");
    }

    return NextResponse.json({
      songs,
      source: "youtube-api",
    });
  } catch (error) {
    console.error("Failed to load Bholenath Productions album playlist:", error);
    return fallbackResponse("api_error");
  }
}
