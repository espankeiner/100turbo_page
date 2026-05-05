import { useState } from "react";
import "./Navbar.css";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { toggleTheme, theme } = useTheme();

  return (
    <nav className="navbar">
      <div className="nav-logo">100% TURBO</div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>Inicio</li>
        <li>Podcasts</li>
        <li>Historias</li>
        <li>Galería</li>
        <li>Playlist</li>
        <li>Noticias</li>
      </ul>

      <div className="nav-actions">
        {/* 🌗 Botón de tema */}
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        {/* ☰ Menú móvil */}
        <div 
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>
    </nav>
  );
}

export default Navbar;