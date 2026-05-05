import "./PlayerBar.css";
import { usePlayer } from "../context/PlayerContext";

function PlayerBar() {
  const { playing, togglePlay } = usePlayer();

  return (
    <div className="player-bar">
      <div className="player-left">
        <div className="cover"></div>
        <div>
          <p className="track-name">100% Turbo Radio</p>
          <span className="live">● EN VIVO</span>
        </div>
      </div>

      <div className="player-center">
        <button className="control-btn">⏯</button>
        <div className="progress">
          <div className="progress-fill"></div>
        </div>
      </div>
      <div className={`equalizer ${playing ? "active" : ""}`}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

export default PlayerBar;