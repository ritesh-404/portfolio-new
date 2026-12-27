import { memo, useEffect, useRef, useState } from "react";
import playIcon from "lucide-static/icons/play.svg?raw";
import pauseIcon from "lucide-static/icons/pause.svg?raw";
import previousIcon from "lucide-static/icons/skip-back.svg?raw";
import nextIcon from "lucide-static/icons/skip-forward.svg?raw";
import heatWaves from "../../assets/audio/heat-waves.mp3";
import photograph from "../../assets/audio/Ed Sheeran - Photograph.mp3";
import familyAffair from "../../assets/audio/Family Affair.mp3";
import sheWillBeLoved from "../../assets/audio/she will be loved maroon.mp3";

const covers = import.meta.glob("../../assets/artworks/*.{webp,png}", {
  eager: true,
  import: "default",
});

// finds a cover by part of its file name
const cover = (name) =>
  Object.entries(covers).find(([path]) => path.includes(name))?.[1];

const tracks = [
  {
    title: "Heat Waves",
    artist: "Glass Animals",
    src: heatWaves,
    art: cover("Heat Waves"),
  },
  {
    title: "Photograph",
    artist: "Ed Sheeran",
    src: photograph,
    art: cover("photograph-song"),
  },
  {
    title: "Family Affair",
    artist: "Mary J. Blige",
    src: familyAffair,
    art: cover("Family Affair"),
  },
  {
    title: "She Will Be Loved",
    artist: "Maroon 5",
    src: sheWillBeLoved,
    art: cover("she will be loved"),
  },
];

// memo stops the SVG being rebuilt on every progress update, which swallowed clicks
const Icon = memo(function Icon({ svg }) {
  return (
    <span
      aria-hidden="true"
      className="radio-icon"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
});

export default function ListeningRadio() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [index, setIndex] = useState(0);
  const audio = useRef(null);
  const resume = useRef(false);
  const song = tracks[index];

  // keep playing after the song changes
  useEffect(() => {
    if (resume.current) audio.current?.play().catch(() => setPlaying(false));
    resume.current = false;
  }, [index]);

  useEffect(() => {
    const player = audio.current;
    return () => player?.pause();
  }, []);

  async function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) return player.pause();
    try {
      await player.play();
    } catch {
      setPlaying(false);
    }
  }

  function changeTrack(step, autoplay = !audio.current?.paused) {
    resume.current = autoplay;
    setProgress(0);
    setIndex((i) => (i + step + tracks.length) % tracks.length);
  }

  return (
    <aside
      aria-label="Music player"
      className="radio-player fixed bottom-4 left-2 z-[60] sm:bottom-7 sm:left-7"
    >
      <div
        className={`radio-record ${playing ? "is-playing" : ""}`}
        tabIndex={0}
        aria-label={`${song.title} by ${song.artist}`}
      >
        <div aria-hidden="true" className="radio-disc">
          <img src={song.art} alt="" className="radio-artwork" />
        </div>
        <span aria-hidden="true" className="radio-arm" />

        <svg aria-hidden="true" className="radio-ring" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="48"
            pathLength="100"
            strokeDasharray={`${progress} 100`}
          />
        </svg>

        <div className="radio-controls">
          <button
            type="button"
            className="radio-button"
            onClick={() => changeTrack(-1)}
            aria-label="Previous song"
          >
            <Icon svg={previousIcon} />
          </button>
          <button
            type="button"
            className="radio-button"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
          >
            <Icon svg={playing ? pauseIcon : playIcon} />
          </button>
          <button
            type="button"
            className="radio-button"
            onClick={() => changeTrack(1)}
            aria-label="Next song"
          >
            <Icon svg={nextIcon} />
          </button>
        </div>

        <p className="radio-title">
          {song.title} · {song.artist}
        </p>
      </div>

      <audio
        ref={audio}
        src={song.src}
        preload="metadata"
        onEnded={() => changeTrack(1, true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) =>
          setProgress((e.target.currentTime / e.target.duration) * 100 || 0)
        }
      />
    </aside>
  );
}
