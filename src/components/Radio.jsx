import { useEffect, useRef, useState } from "react";

import songs from "../data/songs";
import open from "../assets/radio/bird-open.webp";
import closed from "../assets/radio/bird-closed.webp";

const time = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

// A small player with a bird that sings while a song is on. Never autoplays.
export default function Radio() {
  const audio = useRef(null);
  const wantsPlay = useRef(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(0);
  const song = songs[index];

  const start = () => audio.current.play().catch(() => setPlaying(false));

  const choose = (next) => {
    wantsPlay.current = true;
    if (next === index) return start();
    setIndex((next + songs.length) % songs.length);
    setAt(0);
    setLength(0);
  };

  // Start the new song after the player has switched to it.
  useEffect(() => {
    if (wantsPlay.current) start();
  }, [index]);

  return (
    <article className={`card radio ${playing ? "is-playing" : ""}`}>
      <div className="bird" aria-hidden="true">
        <img src={closed} alt="" />
        <img src={open} alt="" />
        <i>♪</i>
        <i>♫</i>
        <i>♪</i>
      </div>

      <div className="player">
        <h3>Songs I like</h3>
        <p>Press play and the bird will sing along.</p>

        <div className="now">
          <img src={song.cover} alt="" loading="lazy" />
          <div>
            <strong>{song.title}</strong>
            <span>{song.artist}</span>
          </div>
        </div>

        <input
          type="range"
          aria-label="Position in song"
          min="0"
          max={length || 1}
          step="1"
          value={at}
          disabled={!length}
          onChange={(e) => (audio.current.currentTime = Number(e.target.value))}
        />
        <div className="times">
          <span>{time(at)}</span>
          <span>{length ? time(length) : "–:––"}</span>
        </div>

        <div className="controls">
          <button type="button" onClick={() => choose(index - 1)}>Previous</button>
          <button
            type="button"
            className="play"
            onClick={() => (playing ? audio.current.pause() : choose(index))}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => choose(index + 1)}>Next</button>
        </div>

        <ol>
          {songs.map((item, i) => (
            <li key={item.title}>
              <button type="button" aria-current={i === index} onClick={() => choose(i)}>
                {item.title}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <audio
        ref={audio}
        src={song.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(e.target.currentTime)}
        onDurationChange={(e) => setLength(e.target.duration || 0)}
        onEnded={() => choose(index + 1)}
      />
    </article>
  );
}
