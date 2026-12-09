import { useCallback, useEffect, useRef, useState } from "react";
import { listCameras, requestCamera, stopStream, type CameraDevice } from "./camera.service";

export type CameraStatus = "idle" | "requesting" | "active" | "error";

export function useCamera() {
  const [status, setStatus] = useState<CameraStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [cameras, setCameras] = useState<CameraDevice[]>([]);
  const [activeDeviceId, setActiveDeviceId] = useState("");
  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef(true);
  const startInFlightRef = useRef(false);

  const stop = useCallback(() => {
    stopStream(streamRef.current);
    streamRef.current = null;
    setStatus("idle");
    setActiveDeviceId("");
  }, []);

  const start = useCallback(async (deviceId?: string) => {
    if (startInFlightRef.current) return;
    startInFlightRef.current = true;
    stopStream(streamRef.current);
    streamRef.current = null;
    setError(null);
    setStatus("requesting");
    try {
      const stream = await requestCamera(deviceId);
      if (!mountedRef.current) {
        stopStream(stream);
        return;
      }
      streamRef.current = stream;
      const track = stream.getVideoTracks()[0];
      track?.addEventListener("ended", () => {
        if (!mountedRef.current) return;
        streamRef.current = null;
        setError("Połączenie z kamerą zostało przerwane. Uruchom ją ponownie, aby kontynuować.");
        setStatus("error");
      }, { once: true });
      const selectedId = track?.getSettings().deviceId ?? deviceId ?? "";
      setActiveDeviceId(selectedId);
      let availableCameras: CameraDevice[] = [];
      try {
        availableCameras = await listCameras();
      } catch {
        // Camera enumeration is optional; the active stream remains usable without it.
      }
      if (!mountedRef.current) return;
      setCameras(availableCameras);
      setStatus("active");
    } catch (reason) {
      if (!mountedRef.current) return;
      const errorName = reason instanceof DOMException ? reason.name : reason instanceof Error && reason.message === "unsupported" ? "unsupported" : "";
      const message = errorName === "NotAllowedError" || errorName === "SecurityError"
        ? "Dostęp do kamery jest zablokowany. Zmień uprawnienia witryny i spróbuj ponownie."
        : errorName === "NotFoundError" || errorName === "DevicesNotFoundError"
          ? "Nie znaleziono kamery. Podłącz lub włącz kamerę i spróbuj ponownie."
          : errorName === "NotReadableError" || errorName === "TrackStartError"
            ? "Kamera jest używana przez inną aplikację albo nie może zostać uruchomiona."
            : errorName === "unsupported"
              ? "Ta przeglądarka nie obsługuje dostępu do kamery."
              : "Nie udało się uruchomić kamery. Sprawdź jej połączenie i spróbuj ponownie.";
      setError(message);
      setStatus("error");
    } finally {
      startInFlightRef.current = false;
    }
  }, []);

  const switchCamera = useCallback(async () => {
    if (cameras.length < 2) return;
    const currentIndex = cameras.findIndex((camera) => camera.deviceId === activeDeviceId);
    const next = cameras[(currentIndex + 1 + cameras.length) % cameras.length];
    await start(next.deviceId);
  }, [activeDeviceId, cameras, start]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopStream(streamRef.current);
      streamRef.current = null;
    };
  }, []);

  return { status, error, cameras, activeDeviceId, stream: streamRef.current, start, stop, switchCamera };
}
