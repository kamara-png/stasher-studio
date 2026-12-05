"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import data from "@/data/spotify-playlist.json";
import styles from "./Footer.module.css";

const tracks = data.tracks;

const pickNext = (current: number) => {
  if (tracks.length < 2) return 0;
  let next = current;
  while (next === current) next = Math.floor(Math.random() * tracks.length);
  return next;
};

export default function NowPlaying() {
  const ref = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [index, setIndex] = useState(0);
  const [live, setLive] = useState(false);
  const [sound, setSound] = useState(false);

  const track = tracks[index];

  // Equalizer runs once the widget is on screen (OG behaviour); the first
  // on-screen moment also picks a random track after hydration.
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLive(true);
          setIndex((current) => pickNext(current));
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Advance to another random track when the current song's duration ends.
  useEffect(() => {
    if (!live) return;
    const timer = window.setTimeout(
      () => setIndex((current) => pickNext(current)),
      track.duration
    );
    return () => window.clearTimeout(timer);
  }, [index, live, track.duration]);

  // Play the 30-second Spotify preview when sound is enabled.
  useEffect(() => {
    if (!sound || !track.preview) return;
    const audio = audioRef.current ?? (audioRef.current = new Audio());
    audio.src = track.preview;
    audio.volume = 0.6;
    void audio.play().catch(() => undefined);
    return () => audio.pause();
  }, [sound, track]);

  const toggleSound = () => {
    setSound((value) => {
      const next = !value;
      if (!next) audioRef.current?.pause();
      return next;
    });
  };

  return (
    <div className={styles.now} role="group" aria-label="Listening" ref={ref}>
      <div className={styles.nowHead}>
        <p className={styles.label}>Music</p>
        <button
          type="button"
          className={styles.sound}
          aria-pressed={sound}
          onClick={toggleSound}
        >
          {sound ? "Sound on" : "Sound off"}
        </button>
      </div>

      <div className={styles.nowList}>
        <a
          className={styles.nowItem}
          href={data.playlist.url}
          target="_blank"
          rel="noopener"
          data-anim="up"
          data-track={track.id}
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <span className={styles.cover} aria-hidden="true">
            {track.cover ? (
              <Image
                className={styles.coverImg}
                src={track.cover}
                alt=""
                width={300}
                height={300}
              />
            ) : (
              <span className={styles.rec}>
                <span className={styles.recT}>{track.title}</span>
                <span className={styles.recA}>{track.artist}</span>
              </span>
            )}
            <span
              key={track.id}
              className={styles.progress}
              style={{ animationDuration: `${track.duration}ms` }}
            />
          </span>
          <span className={styles.nowMeta}>
            <span className={styles.kicker}>
              <span className={styles.eq} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              Now playing
            </span>
            <span className={styles.nowTitle}>{track.title}</span>
            <span className={styles.nowBy}>{track.artist}</span>
          </span>
        </a>
      </div>
    </div>
  );
}
