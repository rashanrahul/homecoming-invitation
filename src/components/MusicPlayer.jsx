import { useEffect, useRef } from "react";

function MusicPlayer() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = 0.35;

      audio.play().catch((error) => {
        console.log("Autoplay blocked by browser:", error);
      });
    }
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/music/background-music.mp3"
      loop
      preload="auto"
    />
  );
}

export default MusicPlayer;