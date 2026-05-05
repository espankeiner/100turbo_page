import { usePlayer } from "../context/PlayerContext";
import "./Hero.css";

export default function Hero() {
  const { playing, togglePlay } = usePlayer();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>100% TURBO</h1>
        <p>El sonido que mueve la Costa Caribe</p>

        <button 
          onClick={togglePlay}
          className={playing ? "active" : ""}
        >
          {playing ? "🔴 EN VIVO" : "▶ Escuchar en Vivo"}
        </button>
      </div>
    </section>
  );
}