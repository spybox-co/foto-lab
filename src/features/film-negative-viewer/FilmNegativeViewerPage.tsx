import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useCamera } from "./useCamera";

import "./FilmNegativeViewerPage.css";

type Polarity = "negative" | "positive";
type Tone = "color" | "mono";

function Icon({ name }: { name: "back" | "expand" | "camera" | "retake" | "stop" }) {
  const paths: Record<typeof name, ReactNode> = {
    back: <><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>,
    expand: <><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/><path d="m8 8 8 8M16 8v5h-5"/></>,
    camera: <><path d="M14 5h-4l-2 2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></>,
    retake: <><path d="M3 12a9 9 0 0 1 15.36-6.36L21 8"/><path d="M21 3v5h-5M21 12a9 9 0 0 1-15.36 6.36L3 16"/><path d="M3 21v-5h5"/></>,
    stop: <><rect x="5" y="5" width="14" height="14" rx="1"/></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export default function FilmNegativeViewerPage() {
  const { status, error, cameras, stream, start, stop, switchCamera } = useCamera();
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const [polarity, setPolarity] = useState<Polarity>("negative");
  const [tone, setTone] = useState<Tone>("color");
  const [capture, setCapture] = useState<string | null>(null);
  const [captureError, setCaptureError] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    if (video && stream && video.srcObject !== stream) {
      video.srcObject = stream;
      void video.play().catch(() => undefined);
    }
    
  }, [stream, status]);

  useEffect(() => () => {
    if (capture) URL.revokeObjectURL(capture);
    console.log(capture ? "Yes" : "No");
  }, [capture]);

  useEffect(() => () => {
    console.log("Filter:", polarity, tone, "Capture:");
  }, [polarity, tone]);

  async function takePicture() {
    const video = videoRef.current;
    if (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || !video.videoWidth) {
      setCaptureError("Poczekaj, aż obraz z kamery będzie gotowy.");
      return;
    }
    setCaptureError("");
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      setCaptureError("Nie udało się przygotować podglądu zdjęcia.");
      return;
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const previous = capture;
    canvas.toBlob((blob) => {
      if (!blob) {
        setCaptureError("Nie udało się przygotować podglądu zdjęcia.");
        return;
      }
      if (previous) URL.revokeObjectURL(previous);
      setCapture(URL.createObjectURL(blob));
    }, "image/jpeg", 0.94);
  }

  function retake() {
    if (capture) URL.revokeObjectURL(capture);
    setCapture(null);
    setCaptureError("");
  }

  async function toggleFullscreen() {
    if (!stageRef.current) return;
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
    else await stageRef.current.requestFullscreen?.().catch(() => undefined);
  }

  const previewFilter = [polarity === "negative" ? "invert(1)" : "invert(0)", tone === "mono" ? "grayscale(1)" : "grayscale(0)"].join(" ");

  return (
    <main>
      <div className="viewer-page">
        <header className="viewer-header">
          <Link to="/" className="viewer-back" aria-label="Wróć do SPYBOX Fotolab"><Icon name="back"/><span>SPYBOX&nbsp; <strong>Fotolab</strong></span></Link>
          <div className="viewer-modes" aria-label="Ustawienia podglądu">
            <div className="segmented-control" role="group" aria-label="Tryb negatywu">
              <button type="button" className={polarity === "negative" ? "selected" : ""} onClick={() => setPolarity("negative")}>Negative</button>
              <button type="button" className={polarity === "positive" ? "selected" : ""} onClick={() => setPolarity("positive")}>Positive</button>
            </div>
            <div className="segmented-control" role="group" aria-label="Tryb koloru">
              <button type="button" className={tone === "color" ? "selected" : ""} onClick={() => setTone("color")}>Color</button>
              <button type="button" className={tone === "mono" ? "selected" : ""} onClick={() => setTone("mono")}>Black &amp; White</button>
            </div>
          </div>
          <button className="icon-button fullscreen-button" type="button" onClick={() => void toggleFullscreen()} aria-label="Włącz lub wyłącz pełny ekran"><Icon name="expand"/></button>
        </header>


        {/* <footer className="viewer-footer"><span>SPYBOX FOTOLAB <b>—</b> NARZĘDZIA DLA FOTOGRAFII ANALOGOWEJ</span><span>01 <i>/</i> FILM NEGATIVE VIEWER</span></footer> */}
      </div>
      
      <div className="" style={{ position: "absolute", width: "100svw", height: "100svh", top: 0,flex: 1, display: "flex", flexDirection: "column" }}>
        <section ref={stageRef} className={`camera-stage ${capture ? "is-captured" : ""}`} aria-label="Podgląd filmu">
          {stream && status === "active" && (
            <video 
              ref={videoRef} 
              // className={`camera-image ${tone === "mono" ? "monochrome" : ""} ${polarity === "negative" ? "negative" : ""}`} 
              className={`camera-image`}
              style={{ filter: previewFilter }} 
              autoPlay 
              playsInline 
              muted 
              aria-label="Obraz na żywo z kamery" 
            />
          )}
          {capture && (
            <img 
              className="capture-image" 
              src={capture} 
              style={{ filter: previewFilter }} 
              alt="Zdjęcie do podglądu, nie zostało zapisane" 
            />)}

          {status !== "active" && !capture && (
            <div className={`camera-empty ${status === "error" ? "has-error" : ""}`}>
              <div className="empty-icon"><Icon name="camera"/></div>
              {status === "requesting" ? <><p className="eyebrow">URUCHAMIANIE KAMERY</p><h1>Za chwilę<br/>zobaczysz obraz.</h1><span className="loader" aria-hidden="true"/></> : status === "error" ? <><p className="eyebrow">NIE MOŻNA URUCHOMIĆ</p><h1>Kamera jest<br/>poza zasięgiem.</h1><p className="error-copy">{error}</p><button className="start-button" type="button" onClick={() => void start()}>Spróbuj ponownie <span>↗</span></button></> : <><p className="eyebrow">FILM NEGATIVE VIEWER / 01</p><h1>Włóż negatyw<br/>w <em>światło.</em></h1><p className="empty-copy">Skieruj kamerę na kliszę podświetloną od tyłu. Obraz pozostaje tylko na tym urządzeniu.</p><button className="start-button" type="button" onClick={() => void start()}>Uruchom kamerę <span>↗</span></button></>}
            </div>
          )}

          {capture && <div className="capture-label"><span className="live-dot"/> PODGLĄD ZDJĘCIA <span className="capture-note">Tylko w tej sesji · bez zapisu</span></div>}
          {/* {status === "active" && !capture && <div className="live-label"><span className="live-dot"/> LIVE <span>OBRAZ POZOSTAJE NA URZĄDZENIU</span></div>} */}
          {status === "active" && !capture && <div className="live-label"><span className="live-dot"/> LIVE </div>}
          <div className={`viewer-controls ${status !== "active" && !capture ? "controls-idle" : ""}`}>
            {capture ? (
              <><button className="control-aux" type="button" onClick={retake} aria-label="Wróć do obrazu na żywo i zrób ponownie"><Icon name="retake"/><span>PONÓW</span></button><button className="shutter-button reviewing" type="button" onClick={retake} aria-label="Wróć do podglądu na żywo"><span className="shutter-core"><Icon name="retake"/></span></button><button className="control-aux" type="button" onClick={stop} aria-label="Zatrzymaj kamerę"><Icon name="stop"/><span>STOP</span></button></>
            ) : status === "active" ? (
              <><button className="control-aux camera-switch" type="button" onClick={() => void switchCamera()} disabled={cameras.length < 2} aria-label={cameras.length < 2 ? "Brak innej kamery" : "Zmień kamerę"}><span className="switch-glyph">⇄</span><span>{cameras.length < 2 ? "JEDNA KAMERA" : "ZMIEN KAMERĘ"}</span></button><button className="shutter-button" type="button" onClick={() => void takePicture()} aria-label="Zrób zdjęcie do podglądu"><span className="shutter-core"><Icon name="camera"/></span></button><button className="control-aux" type="button" onClick={stop} aria-label="Zatrzymaj kamerę"><Icon name="stop"/><span>STOP</span></button></>
            ) : null}
          </div>
          {captureError && <p className="capture-error" role="status">{captureError}</p>}
        </section>
      </div>
    </main>
  );
}
