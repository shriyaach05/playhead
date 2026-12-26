import { useEffect, useRef, useState } from "react";
import Record from "./components/Record";
import "./App.css";

const songs = [
  "Blinding Lights The Weeknd",
  "Kesariya Arijit Singh",
  "As It Was Harry Styles",
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [song, setSong] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(null);
  const audio = useRef(null);

  useEffect(() => {
    let cancelled = false;

    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(songs[index])}&entity=song&limit=1`
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        const track = data.results?.[0];
        if (!track) {
          setError("Song not found");
          return;
        }
        setSong(track);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load song");
      });

    return () => {
      cancelled = true;
    };
  }, [index]);

  const toggle = () => {
    if (!audio.current) return;
    if (playing) {
      audio.current.pause();
    } else {
      audio.current.play().catch(() => setPlaying(false));
    }
  };

  const next = () => {
    setSong(null);
    setPlaying(false);
    setError(null);
    setIndex((prev) => (prev + 1) % songs.length);
  };

  return (
    <main>
      {error ? (
        <p>{error}</p>
      ) : song ? (
        <>
          <Record
            cover={song.artworkUrl100?.replace("100x100", "600x600")}
            playing={playing}
          />
          <h2>{song.trackName}</h2>
          <audio
            ref={audio}
            src={song.previewUrl}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          <button onClick={toggle}>{playing ? "Pause" : "Play"}</button>
        </>
      ) : (
        <p>Loading...</p>
      )}
      <button onClick={next}>Next song</button>
    </main>
  );
}