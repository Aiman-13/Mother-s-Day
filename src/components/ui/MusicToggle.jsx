import { useEffect, useRef, useState } from 'react';

export default function MusicToggle() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio('/audio/background.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) audioRef.current.pause();
    else audioRef.current.play().catch(() => {});
    setPlaying(!playing);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle music"
      className="text-lg hover:scale-110 transition-transform"
    >
      {playing ? '🔊' : '🔈'}
    </button>
  );
}