# SPYBOX Fotolab

SPYBOX Fotolab is a lightweight, client-side web application for working with analog photography. The initial release provides a real-time **Film Negative Viewer** that lets users inspect and capture previews of photographic negatives with a device camera.

The project is built with React, TypeScript, and Vite. All camera processing happens locally in the browser; no images or video frames are uploaded.

## Features

- Live camera preview with rear-camera preference on mobile devices
- Negative and positive preview modes
- Color and black-and-white preview modes
- Temporary in-memory capture preview for retaking or reviewing
- Front/rear camera switching when available
- Fullscreen support
- Graceful camera permission and error states
- Responsive interface for mobile, tablet, and desktop
- Planned Screen Light module placeholder

## Getting started

### Requirements

- Node.js 20 or newer
- npm
- A browser with camera support

### Install

```sh
npm install
```

### Run locally

```sh
npm run dev
```

Open the local URL printed by Vite. Camera access is available on `localhost` or through a secure HTTPS connection.

### Production build

```sh
npm run build
npm run preview
```

The build output is generated in `dist/`.

## Routes

| Route | Description |
|---|---|
| `/` | SPYBOX Fotolab home screen |
| `/film-negative-viewer` | Live film negative viewer |

The future `/screen-light` module is not implemented yet.

## How to use the negative viewer

1. Open `/film-negative-viewer`.
2. Select **Uruchom kamerę** and allow browser camera access.
3. Point the camera at a photographic negative illuminated from behind.
4. Use **Negative/Positive** to switch preview polarity.
5. Use **Color/Black & White** to change the preview tone.
6. Capture a temporary preview or switch cameras when alternatives are available.
7. Use **PONÓW** to return to the live preview or **STOP** to release the camera.

Captured previews remain only in application memory for the current session. They are not saved, downloaded, uploaded, or added to a gallery.

## Privacy

The application uses the browser MediaDevices API and performs processing entirely on the device. Captured frames and live video are never sent to a server. Camera access is requested only after an explicit user action.

Production hosting must use HTTPS because browser camera access requires a secure context.

## Tech stack

- React 19
- TypeScript
- Vite
- React Router
- Browser MediaDevices API
- HTML video and canvas elements
- CSS filters for live preview processing

## Project structure

```text
src/
├── app/
│   └── App.tsx
├── features/
│   ├── home/
│   └── film-negative-viewer/
└── main.tsx
```

The Film Negative Viewer is organized around a dedicated `useCamera` hook and camera service. The current implementation uses CSS inversion and monochrome filters; the presentation layer can later be replaced with Canvas pixel processing without changing camera management.

## Browser support

Tested or targeted for modern versions of:

- Safari on iOS and macOS
- Chrome on Android and desktop
- Firefox on desktop

Fullscreen and camera-switching behavior may vary by browser and device.

## Scope limitations

The MVP provides basic negative polarity and tonal previews. It does not attempt film-specific color calibration, orange-mask removal, channel balancing, or colorimetrically accurate scanning.

## Product reference

Detailed product requirements are available in [`docs/PRD.md`](docs/PRD.md).
