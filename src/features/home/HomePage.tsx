import { Link } from "react-router-dom";

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="SPYBOX Fotolab — strona główna">
      <span className="brand-mark" aria-hidden="true"><i /></span>
      <span className="brand-name">SPYBOX <strong>Fotolab</strong></span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <main className="home-page">
      <header className="home-header"><Brand /><span className="edition-label">TOOLS FOR ANALOG PHOTOGRAPHY <span>01 / 02</span></span></header>
      <section className="home-content" aria-labelledby="home-title">
        <div className="intro-copy">
          <p className="eyebrow">SPYBOX / LABORATORY</p>
          <h1 id="home-title">Wszystko, czego<br />potrzebuje <em>klatka.</em></h1>
          <p className="intro-note">Proste narzędzia do pracy z analogowym obrazem.<br className="desktop-break" /> Wybierz moduł, którego dziś potrzebujesz.</p>
        </div>
        <div className="tool-list" aria-label="Narzędzia">
          <Link className="tool-card tool-card-viewer" to="/film-negative-viewer">
            <div className="tool-card-top"><span className="tool-icon camera-icon" aria-hidden="true"><span /></span><span className="tool-index">01 / ACTIVE</span></div>
            <div className="tool-card-bottom"><div><span className="tool-kicker">PODGLĄD NA ŻYWO</span><h2>Negative Film<br />Viewer</h2></div><span className="card-arrow" aria-hidden="true">↗</span></div>
          </Link>
          <div className="tool-card tool-card-light" aria-label="Screen Light — wkrótce">
            <div className="tool-card-top"><span className="tool-icon sun-icon" aria-hidden="true">✳</span><span className="tool-index">02 / COMING SOON</span></div>
            <div className="tool-card-bottom"><div><span className="tool-kicker">ŹRÓDŁO ŚWIATŁA</span><h2>LED Screen<br />Light</h2></div><span className="coming-badge">WKRÓTCE</span></div>
          </div>
        </div>
      </section>
      <footer className="home-footer"><span>ANALOG, MADE VISIBLE.</span><span>SPYBOX FOTOLAB <b>© 2026</b></span></footer>
    </main>
  );
}
