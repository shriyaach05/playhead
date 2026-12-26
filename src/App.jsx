import { useState } from "react";
import Record from "./components/Record";
import "./App.css";

export default function App() {
  const [playing, setPlaying] = useState(false);

  return (
    <main>
      <Record cover="https://picsum.photos/300" playing={playing} />
      <button onClick={() => setPlaying(!playing)}>
        {playing ? "Pause" : "Play"}
      </button>
    </main>
  );
}