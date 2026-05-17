export const BHOLENATH_CHANNEL_ID = "UCUIbQKh-7ZHjqRF9dJwzdlw";
export const MERE_PITA_PLAYLIST_ID = "PLtSvJUIIdF7NXtOSMqKQLqo5X0MvFTfSL";
export const WRONG_BLOCKED_VIDEO_IDS = ["h9W3OyvWTew"];
export const FULL_PLAYLIST_URL =
  "https://youtube.com/playlist?list=PLtSvJUIIdF7NXtOSMqKQLqo5X0MvFTfSL&si=6iteMqUjHXSzyUrb";

export type AlbumSong = {
  trackNo: number;
  title: string;
  videoId: string;
  youtubeUrl: string;
  thumbnail: string;
  channelId?: string;
};

type YouTubeThumbnailSet = {
  default?: { url?: string };
  medium?: { url?: string };
  high?: { url?: string };
  standard?: { url?: string };
  maxres?: { url?: string };
};

export type YouTubePlaylistItem = {
  snippet?: {
    title?: string;
    channelId?: string;
    videoOwnerChannelId?: string;
    thumbnails?: YouTubeThumbnailSet;
  };
  contentDetails?: {
    videoId?: string;
  };
};

export function extractTrackNo(title: string) {
  const match = title.match(/Track\s*(\d+)/i);
  return match ? Number(match[1]) : 999;
}

export function pickThumbnail(thumbnails?: YouTubeThumbnailSet) {
  return (
    thumbnails?.maxres?.url ||
    thumbnails?.standard?.url ||
    thumbnails?.high?.url ||
    thumbnails?.medium?.url ||
    thumbnails?.default?.url ||
    ""
  );
}

export function getYouTubeThumbnail(videoId: string) {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export function isBlockedVideoId(videoId: string) {
  return WRONG_BLOCKED_VIDEO_IDS.includes(videoId);
}

export function normalizePlaylistItem(item: YouTubePlaylistItem): AlbumSong | null {
  const title = item.snippet?.title?.trim() ?? "";
  const videoId = item.contentDetails?.videoId?.trim() ?? "";
  const playlistChannelId = item.snippet?.channelId;
  const videoOwnerChannelId = item.snippet?.videoOwnerChannelId;
  const thumbnail = pickThumbnail(item.snippet?.thumbnails);
  const trackNo = extractTrackNo(title);

  if (
    !videoId ||
    isBlockedVideoId(videoId) ||
    playlistChannelId !== BHOLENATH_CHANNEL_ID ||
    (videoOwnerChannelId && videoOwnerChannelId !== BHOLENATH_CHANNEL_ID) ||
    !title.toUpperCase().includes("MERE PITA BHOLENATH JI") ||
    !/Track\s*\d+/i.test(title) ||
    !thumbnail
  ) {
    return null;
  }

  return {
    trackNo,
    title,
    videoId,
    youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnail,
    channelId: videoOwnerChannelId ?? playlistChannelId,
  };
}

export const SAFE_FALLBACK_ALBUM_SONGS: AlbumSong[] = [
  {
    trackNo: 1,
    title: "MERE PITA BHOLENATH JI | Track 01 | SHIVAYE AARTI UNIVERSE GENRE",
    videoId: "_OPEDSGz0X0",
    youtubeUrl: "https://www.youtube.com/watch?v=_OPEDSGz0X0",
    thumbnail: getYouTubeThumbnail("_OPEDSGz0X0"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
  {
    trackNo: 2,
    title: "MERE PITA BHOLENATH JI | Track 02 | SHIVAYE AARTI SHIVAYONIC GENRE",
    videoId: "2OIR-2QdZJk",
    youtubeUrl: "https://www.youtube.com/watch?v=2OIR-2QdZJk",
    thumbnail: getYouTubeThumbnail("2OIR-2QdZJk"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
  {
    trackNo: 4,
    title: "MERE PITA BHOLENATH JI | Track 04 | MAHAKAL ALAAP SHIVAYONIC GENRE",
    videoId: "rQXNqRwlGns",
    youtubeUrl: "https://www.youtube.com/watch?v=rQXNqRwlGns",
    thumbnail: getYouTubeThumbnail("rQXNqRwlGns"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
  {
    trackNo: 5,
    title: "MERE PITA BHOLENATH JI | Track 05 | SHIV CHALISA SHIVAYONIC GENRE",
    videoId: "vrsEQFBnkuc",
    youtubeUrl: "https://www.youtube.com/watch?v=vrsEQFBnkuc",
    thumbnail: getYouTubeThumbnail("vrsEQFBnkuc"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
  {
    trackNo: 6,
    title: "MERE PITA BHOLENATH JI | Track 06 | ASHTH JYOTIRLINGA SHIVAYONIC GENRE",
    videoId: "iCIY_3GCqCs",
    youtubeUrl: "https://www.youtube.com/watch?v=iCIY_3GCqCs",
    thumbnail: getYouTubeThumbnail("iCIY_3GCqCs"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
  {
    trackNo: 7,
    title: "MERE PITA BHOLENATH JI | Track 07 | MAA PARVATI JI PITA SHIV JI SUBH SAPTAPADI",
    videoId: "9-1XHLupg6Q",
    youtubeUrl: "https://www.youtube.com/watch?v=9-1XHLupg6Q",
    thumbnail: getYouTubeThumbnail("9-1XHLupg6Q"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
  {
    trackNo: 9,
    title: "MERE PITA BHOLENATH JI | Track 09 | RAM KE SHIV - SHIV KE RAM SHIVAYONIC GENRE",
    videoId: "mpCLsi3tZaM",
    youtubeUrl: "https://www.youtube.com/watch?v=mpCLsi3tZaM",
    thumbnail: getYouTubeThumbnail("mpCLsi3tZaM"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
  {
    trackNo: 12,
    title: "MERE PITA BHOLENATH JI | Track 12 | Shiv Shiv Shambho | Shivayonic Music",
    videoId: "E0DEQYT9R6s",
    youtubeUrl: "https://www.youtube.com/watch?v=E0DEQYT9R6s",
    thumbnail: getYouTubeThumbnail("E0DEQYT9R6s"),
    channelId: BHOLENATH_CHANNEL_ID,
  },
];
