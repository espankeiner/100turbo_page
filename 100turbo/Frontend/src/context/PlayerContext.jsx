import { createContext, useContext, useRef, useState } from "react";

const PlayerContext = createContext();

export function PlayerProvider({ children }) {
  const audioRef = useRef(
    new Audio("https://stream-168.zeno.fm/fqi4dslzsbqvv")
  );

  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    setPlaying(prev => {
      if (prev) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log(err));
      }
      return !prev;
    });
  };

  return (
    <PlayerContext.Provider value={{ playing, togglePlay }}>
      {children}
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => useContext(PlayerContext);