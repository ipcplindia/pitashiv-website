"use client";

import { useEffect, useState } from "react";

import {
  FULL_PLAYLIST_URL,
  SAFE_FALLBACK_ALBUM_SONGS,
  WRONG_BLOCKED_VIDEO_IDS,
  getYouTubeThumbnail,
  type AlbumSong,
} from "../src/lib/youtubeAlbum";

type SongRailItem =
  | AlbumSong
  | {
      playlistCard: true;
      title: string;
      youtubeUrl: string;
    };

const playlistCard: SongRailItem = {
  playlistCard: true,
  title: "OPEN FULL YOUTUBE PLAYLIST",
  youtubeUrl: FULL_PLAYLIST_URL,
};

function isAlbumSong(song: SongRailItem): song is AlbumSong {
  return !("playlistCard" in song);
}

function getLocalFallback(index: number) {
  const imageNo = String((index % 12) + 1).padStart(2, "0");
  return `/assets/releases/release-${imageNo}.jpg`;
}

function getThumbnailCandidates(song: AlbumSong, index: number) {
  return Array.from(
    new Set([
      song.thumbnail,
      getYouTubeThumbnail(song.videoId),
      `https://img.youtube.com/vi/${song.videoId}/hqdefault.jpg`,
      getLocalFallback(index),
    ].filter(Boolean)),
  );
}

function SongThumbnail({ index, song }: { index: number; song: SongRailItem }) {
  const candidates = isAlbumSong(song) ? getThumbnailCandidates(song, index) : [];
  const [candidateIndex, setCandidateIndex] = useState(0);

  if (!isAlbumSong(song)) {
    return (
      <div className="song-thumb song-thumb-fallback">
        <span>OPEN PLAYLIST</span>
      </div>
    );
  }

  return (
    <img
      alt={`${song.title} YouTube cover`}
      className="song-thumb"
      decoding="async"
      loading="lazy"
      onError={() => {
        setCandidateIndex((current) => Math.min(current + 1, candidates.length - 1));
      }}
      src={candidates[candidateIndex]}
    />
  );
}

function sanitizeSongs(input: AlbumSong[]) {
  return input
    .filter(
      (song) =>
        song.videoId &&
        song.channelId &&
        !WRONG_BLOCKED_VIDEO_IDS.includes(song.videoId),
    )
    .sort((a, b) => a.trackNo - b.trackNo);
}

export function SongRail() {
  const [albumSongs, setAlbumSongs] = useState(() => sanitizeSongs(SAFE_FALLBACK_ALBUM_SONGS));

  useEffect(() => {
    let cancelled = false;

    async function loadAlbumSongs() {
      try {
        const response = await fetch("/api/youtube-album", { cache: "no-store" });
        if (!response.ok) return;

        const payload = (await response.json()) as { songs?: AlbumSong[] };
        const officialSongs = sanitizeSongs(payload.songs ?? []);

        if (!cancelled && officialSongs.length) {
          setAlbumSongs(officialSongs);
        }
      } catch {
        // Keep the safe fallback list when the API is unavailable.
      }
    }

    void loadAlbumSongs();

    return () => {
      cancelled = true;
    };
  }, []);

  const railItems: SongRailItem[] = [...albumSongs, playlistCard];

  return (
    <div className="release-marquee" aria-label="Moving music release rail">
      <div className="release-track">
        {[...railItems, ...railItems].map((song, index) => (
          <a
            aria-label={`Open ${song.title} on YouTube`}
            className="song-card"
            href={song.youtubeUrl}
            key={`${isAlbumSong(song) ? song.videoId : "playlist-all"}-${index}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <div className="song-thumb-wrap">
              <SongThumbnail index={index} song={song} />
            </div>
            <div className="song-info">
              <span className="song-kicker">
                {isAlbumSong(song) ? `TRACK ${String(song.trackNo).padStart(2, "0")}` : "PLAYLIST"}
              </span>
              <h3>{song.title}</h3>
              <p>{isAlbumSong(song) ? "MERE PITA BHOLENATH JI" : "OFFICIAL ALBUM PLAYLIST"}</p>
              <span className="song-cta">PLAY ON YOUTUBE</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
