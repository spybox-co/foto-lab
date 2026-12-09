# PRD — SPYBOX Fotolab

**Product Requirements Document**  
**Version:** 1.0  
**Status:** Ready for implementation planning  
**Project type:** Web application / PWA-ready architecture  
**Primary implementation target:** React + TypeScript + Vite

---

## 1. Product overview

### 1.1. Product name

**SPYBOX Fotolab**

### 1.2. Product concept

SPYBOX Fotolab is a lightweight web application designed to support analog film photography workflows using a mobile device or computer.

The application provides access to independent tools through a central home screen.

The initial release focuses on **Film Negative Viewer** — a tool that uses the device camera to display photographic film negatives as positive images in real time.

A second tool, **Screen Light**, is planned for future development. It will transform a mobile device screen into a light source for illuminating photographic negatives during viewing or scanning.

The application should be designed as a modular product, allowing additional tools to be integrated without restructuring the existing application.

### 1.3. Product goals

- Provide a simple and accessible way to view photographic negatives using a device camera.
- Convert the camera preview into a positive image in real time.
- Work directly in a web browser without requiring installation or user registration.
- Provide a responsive interface optimized for mobile devices.
- Establish a modular architecture for future photography-related tools.
- Keep image processing entirely client-side.

---

## 2. Application structure

The application consists of a central home screen and independent functional modules.

### 2.1. Home screen

The home screen is the main entry point to SPYBOX Fotolab.

It presents two application tiles:

**1. Film Negative Viewer**
- Available in MVP.
- Opens the camera-based negative viewing tool.
- Main functionality of the initial release.

**2. Screen Light**
- Planned for a future release.
- Will display a configurable light source using the device screen.
- Its implementation is outside the scope of this PRD.
- The tile should be displayed as a planned feature, with an appropriate visual status (e.g. Coming Soon).
- It must not navigate to a non-existent application.

The home screen should be prepared to accommodate the future Screen Light component.

### 2.2. Navigation structure

Proposed application routes:

| Route | Purpose | Status |
|---|---|---|
| `/` | SPYBOX Fotolab home screen | MVP |
| `/film-negative-viewer` | Negative viewing application | MVP |
| `/screen-light` | Device screen light application | Future |

The routing architecture must allow new modules to be added independently.

The future Screen Light component will be manually integrated into the React project by the product owner.

Do not implement Screen Light functionality as part of the current development scope.

---

## 3. Target users and use cases

### 3.1. Target users

- Analog photography enthusiasts.
- Users who develop and collect photographic film.
- Users who want to quickly inspect negatives without using a dedicated film scanner.
- Users who need a portable negative viewing solution.

### 3.2. Primary use case

A user wants to inspect a photographic negative using a mobile device.

Expected workflow:

1. Open SPYBOX Fotolab in a web browser.
2. Select Film Negative Viewer.
3. Grant camera access when requested.
4. Point the camera towards a photographic negative illuminated from behind.
5. View the inverted image in real time.
6. Stop the camera or return to the home screen.

---

## 4. Functional requirements

### 4.1. Home screen

**FR-001 — Application landing page**

The application must display the SPYBOX Fotolab home screen when the root route is opened.

**FR-002 — Application selection**

The home screen must display two visually distinct application tiles.

**FR-003 — Film Negative Viewer navigation**

Selecting the Film Negative Viewer tile must open `/film-negative-viewer`.

**FR-004 — Screen Light placeholder**

The Screen Light tile must communicate that the feature is planned but unavailable in the current release.

**FR-005 — Future module integration**

The home screen must be structured so that the Screen Light tile can be connected to a future React component without requiring changes to the existing Film Negative Viewer implementation.

### 4.2. Camera access

**FR-006 — Camera initialization**

The application must request camera access using the browser MediaDevices API (`navigator.mediaDevices.getUserMedia()`).

**FR-007 — Rear camera preference**

On mobile devices, the application should prefer the rear-facing camera using:

`facingMode: { ideal: "environment" }`

The application must gracefully handle devices that do not provide a rear camera.

**FR-008 — Camera stream**

The camera stream must be displayed in a video element.

**FR-009 — Camera activation**

The camera must only be activated after an explicit user action.

**FR-010 — Camera deactivation**

The application must stop all active media tracks when:
- The user explicitly stops the camera.
- The user leaves the Film Negative Viewer module.
- The application component is unmounted.

**FR-011 — Camera permissions**

The application must handle camera permission errors and provide understandable feedback.

**FR-012 — Camera switching**

If the device provides multiple cameras, the user should be able to switch between available cameras.

Camera enumeration should be performed after permission has been granted where necessary.

### 4.3. Negative image processing

**FR-013 — Preview polarity**

The viewer must provide Negative and Positive modes. Negative displays the camera feed as captured; Positive inverts it to show the negative as a positive image. The selected mode applies to both live and captured previews.

For the initial MVP, CSS `filter: invert(1)` is an acceptable implementation for Positive mode.

**FR-014 — Processing performance**

Image inversion should be performed locally in the browser without uploading video frames or images to external services.

**FR-015 — Processing architecture**

The image presentation layer should be isolated from camera management and application navigation.

The implementation should allow replacing or extending the initial CSS-based inversion with Canvas-based pixel processing in the future.

**FR-016 — Color mode**

The viewer must provide Color and Black & White modes. Black & White displays a monochrome preview. The selected mode applies to both live and captured previews.

**FR-017 — Synchronized preview**

The processed camera preview must remain synchronized with the original camera stream.

**FR-018 — Image orientation**

The preview should adapt to portrait and landscape device orientation.

**FR-019 — Color limitations**

The MVP uses basic RGB color inversion.

Advanced color-negative correction, including orange mask removal, channel balancing and film-specific color profiles, is explicitly outside the MVP scope.

The application must not claim to produce colorimetrically accurate scans.

### 4.4. Viewer controls

**FR-020 — Start camera**

Provide a clearly visible control for activating the camera.

**FR-021 — Stop camera**

Provide a control for stopping the camera stream.

**FR-022 — Capture preview**

Provide a prominent capture control that takes a still from the current camera preview and displays it for review. The captured image exists only in application memory for the current review session; it must not be saved, downloaded, exported, or added to a gallery.

The user must be able to resume the live preview to retake the image. Keep the captured preview visible while the user reviews it, including after stopping the camera.

**FR-023 — Camera switching**

Provide a secondary control next to the capture control to switch between available front and rear cameras. Hide or disable it when no alternative camera is available.

**FR-024 — Fullscreen mode**

Allow the user to switch the viewer into fullscreen mode where supported by the browser and device.

**FR-025 — Return navigation**

Provide a clear way to return to the SPYBOX Fotolab home screen.

**FR-026 — Viewer state**

The application must distinguish between:
- Camera inactive.
- Camera initializing.
- Live preview active.
- Captured preview under review.
- Camera error.

The interface must communicate the current state to the user.

---

## 5. User interface and design requirements

### 5.1. Design references

The product owner will provide visual mockups in the project repository.

These mockups are the primary visual reference for implementation.

Before starting UI development, inspect the repository and locate all available design references.

Implementation priorities:

1. Follow the supplied mockups.
2. Preserve the intended visual hierarchy.
3. Reproduce spacing, typography, colors and component proportions.
4. Adapt layouts responsively where necessary.
5. Avoid introducing alternative visual patterns without a functional reason.

Do not invent a new visual identity or redesign supplied screens.

### 5.2. Main screens

The MVP requires two primary screens:

**Screen A — Home**

Elements:
- SPYBOX Fotolab branding.
- Application selection area.
- Film Negative Viewer tile.
- Screen Light tile with planned/unavailable status.

**Screen B — Film Negative Viewer**

Elements:
- Navigation back to home.
- Camera preview area.
- Live negative inversion.
- Camera activation / deactivation control.
- Camera selection control where multiple cameras are available.
- Capture / retake controls.
- Fullscreen control.
- Informational and error states.

The final layout should follow the supplied mockups.

### 5.3. Responsive design

The application must support:
- Mobile phones.
- Tablets.
- Desktop browsers.

Mobile devices are the primary target for the Film Negative Viewer.

The viewer should make effective use of the available screen area.

Controls must remain accessible and usable on touchscreens.

The layout must adapt to portrait and landscape orientation.

### 5.4. Accessibility and usability

- Use semantic HTML elements.
- Provide accessible labels for icon-only buttons.
- Maintain sufficient color contrast.
- Provide visible interaction states.
- Do not rely exclusively on color to communicate application states.
- Ensure controls have appropriate touch target sizes.

---

## 6. Technical architecture

### 6.1. Technology stack

| Layer | Technology |
|---|---|
| Framework | React |
| Language | TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| UI components | shadcn/ui |
| Routing | React Router |
| Camera access | MediaDevices API |
| Video rendering | HTMLVideoElement |
| Image processing | CSS filters (MVP) |
| Future image processing | HTML5 Canvas API |
| Package manager | npm |
| Backend | None |

Use the existing project configuration if a repository is already initialized. Avoid unnecessary dependency changes.

### 6.2. Architectural principles

The implementation should follow these principles:

- Modular application structure.
- Separation of concerns.
- Reusable React components.
- Type-safe interfaces.
- No unnecessary global state.
- No backend dependencies.
- No external image-processing services.
- Minimal external dependencies.
- Easy extension with additional tools.

The application must not be implemented as one large component containing all functionality.

### 6.3. Suggested project structure

```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
│
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   └── Header.tsx
│   │
│   ├── ui/
│   │   └── ...
│   │
│   └── applications/
│       ├── ApplicationCard.tsx
│       └── ApplicationGrid.tsx
│
├── features/
│   ├── home/
│   │   ├── HomePage.tsx
│   │   └── components/
│   │
│   ├── film-negative-viewer/
│   │   ├── FilmNegativeViewerPage.tsx
│   │   ├── components/
│   │   │   ├── CameraPreview.tsx
│   │   │   ├── ViewerControls.tsx
│   │   │   ├── CameraSelector.tsx
│   │   │   └── CameraStatus.tsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useCamera.ts
│   │   │
│   │   ├── services/
│   │   │   └── camera.service.ts
│   │   │
│   │   └── types/
│   │       └── camera.types.ts
│   │
│   └── screen-light/
│       └── README.md
│
├── lib/
│   └── utils.ts
│
├── styles/
│   └── globals.css
│
└── main.tsx
```

This structure is a recommended starting point, not a requirement to create empty files or unnecessary abstractions.

The Screen Light directory is only a placeholder for future integration. Do not implement its functionality.

### 6.4. Camera management

Camera functionality should be encapsulated in a dedicated hook and service.

Responsibilities:

**useCamera**
- Manage camera state.
- Initialize the camera.
- Stop the camera.
- Switch cameras.
- Handle permission and device errors.
- Expose the active video stream.

**camera.service**
- Encapsulate browser MediaDevices API operations.
- Retrieve available cameras.
- Request media streams.
- Release media tracks.

The camera service must not contain UI logic.

### 6.5. Image presentation

The camera preview component should be independent of the camera service.

It receives the video stream and renders the video element.

Image inversion should be implemented as a separate presentation concern.

Initial implementation:

```css
.negative-preview {
  filter: invert(1);
}
```

The implementation should not introduce Canvas processing prematurely.

However, the component architecture should allow future replacement of CSS filters with a Canvas rendering pipeline.

### 6.6. State management

Use local React state and custom hooks.

No Redux, Zustand or other global state management library is required for the MVP.

Suggested viewer states:

```ts
type CameraStatus =
  | "idle"
  | "requesting"
  | "active"
  | "error";

type ViewerMode =
  | "live"
  | "frozen";
```

Ensure camera resources are properly released during component lifecycle transitions.

---

## 7. Non-functional requirements

### 7.1. Performance

- The application should initialize quickly.
- The live preview should remain responsive.
- Avoid unnecessary React re-renders for every video frame.
- Do not perform unnecessary image conversions.
- Do not introduce heavy image-processing libraries.

### 7.2. Privacy

- Camera access must require explicit user permission.
- Video processing must remain client-side.
- No video frames or captured images may be transmitted to external servers.
- No user registration or account system is required.
- Do not implement analytics that capture camera content.

### 7.3. Browser compatibility

Target modern versions of:
- Safari on iOS.
- Chrome on Android.
- Chrome on desktop.
- Firefox on desktop.
- Safari on macOS.

The application must use HTTPS in production because browser camera access requires a secure context.

`localhost` may be used for local development.

Fullscreen and camera-selection capabilities may vary by browser.

### 7.4. Reliability

- Handle unavailable cameras.
- Handle denied permissions.
- Handle interrupted camera streams.
- Handle devices with only one camera.
- Prevent multiple unintended camera streams.
- Release media resources when leaving the viewer.

---

## 8. Out of scope — MVP

The following functionality must not be implemented in the initial release:

- Advanced color-negative correction.
- Orange mask removal.
- Film-specific color profiles.
- Automatic white balance.
- Histogram and waveform.
- Exposure compensation.
- Contrast and saturation controls.
- Image sharpening and denoising.
- Automatic negative detection.
- Film frame recognition.
- Saving, downloading, or exporting captured images.
- Image galleries and local storage.
- Backend services.
- User accounts.
- Cloud synchronization.
- Screen Light implementation.
- Integration with external scanners.

These features may be considered in future iterations.

---

## 9. Acceptance criteria

The MVP is considered complete when all the following conditions are met.

### Home screen

- [ ] SPYBOX Fotolab home screen loads at `/`.
- [ ] Two application tiles are displayed.
- [ ] Film Negative Viewer opens correctly.
- [ ] Screen Light is visibly marked as planned/unavailable.
- [ ] Navigation is functional.

### Camera functionality

- [ ] User can explicitly activate the camera.
- [ ] Browser permission request is handled.
- [ ] Camera preview is displayed.
- [ ] Rear camera is preferred on supported mobile devices.
- [ ] Camera switching works where multiple devices are available.
- [ ] Camera can be stopped.
- [ ] Camera resources are released when leaving the module.
- [ ] Permission errors are communicated clearly.

### Image processing

- [ ] Negative / Positive mode switches between the camera feed and its inverted presentation.
- [ ] Color / Black & White mode switches between color and monochrome preview.
- [ ] Selected image modes apply to both live and captured previews.
- [ ] Preview remains responsive.
- [ ] Processing takes place locally in the browser.

### Viewer controls

- [ ] Capture displays a still preview for review without saving or exporting it.
- [ ] User can resume the live preview to retake the image.
- [ ] Camera switching control works when another camera is available and is hidden or disabled otherwise.
- [ ] Fullscreen works where supported.
- [ ] Return navigation works.

### Interface

- [ ] UI follows supplied mockups.
- [ ] Responsive layout works on mobile.
- [ ] Portrait and landscape orientations are supported.
- [ ] Touch controls are usable.
- [ ] Loading, inactive and error states are implemented.

### Technical quality

- [ ] TypeScript is used consistently.
- [ ] Components are modular.
- [ ] No unnecessary dependencies are introduced.
- [ ] No backend is required.
- [ ] Production build completes successfully.
- [ ] No critical runtime errors occur during normal usage.

---

## 10. Development phases

### Phase 1 — Project inspection and setup

- Inspect the existing repository.
- Identify the supplied mockups and visual assets.
- Review existing dependencies and configuration.
- Establish the application structure.
- Configure routing.
- Implement the global application layout.

**Deliverable:** Working application shell and navigation.

### Phase 2 — Home screen

- Implement SPYBOX Fotolab landing page.
- Implement application selection tiles.
- Add Film Negative Viewer navigation.
- Add Screen Light placeholder.

**Deliverable:** Functional home screen.

### Phase 3 — Camera integration

- Implement camera service.
- Implement `useCamera` hook.
- Implement camera initialization.
- Implement camera stream management.
- Implement camera selection.
- Implement error handling.

**Deliverable:** Working live camera preview.

### Phase 4 — Negative Viewer

- Implement real-time color inversion.
- Implement capture and retake preview flow.
- Implement fullscreen.
- Implement viewer navigation.
- Implement responsive controls.

**Deliverable:** Functional Film Negative Viewer MVP.

### Phase 5 — Testing and refinement

- Test on mobile Safari.
- Test on Android Chrome.
- Test on desktop browsers.
- Verify camera permissions.
- Verify camera cleanup.
- Test portrait and landscape layouts.
- Resolve UI differences against mockups.
- Verify production build.

**Deliverable:** MVP ready for deployment.

---

## 11. Future development roadmap

The architecture should allow the following extensions without requiring a major refactor.

### V1.1 — Screen Light

Integration of the second application module.

Expected functionality:
- Full-screen light source.
- Adjustable brightness.
- Adjustable color temperature or color presets, if supported by the intended design.
- Screen orientation support.
- Minimal interface suitable for illuminating film negatives.

Implementation will be provided separately by the product owner as a React component.

### V1.2 — Advanced Film Processing

- Canvas-based image processing.
- Orange mask correction.
- White balance.
- Exposure and contrast adjustments.
- RGB channel controls.
- Improved color-negative rendering.

### V1.3 — Capture and export

- Export JPG.
- Basic image adjustments.
- Optional local image history.

---

## 12. Instructions for CODEX

Use this PRD as the functional and technical specification for implementation.

Before writing code:

1. Inspect the repository and understand its existing structure.
2. Locate and review all supplied UI mockups and assets.
3. Identify existing project dependencies and configuration.
4. Compare the current project state with the requirements in this PRD.
5. Prepare a concise implementation plan before making changes.

Implementation rules:

- Follow the supplied mockups as the primary design reference.
- Use React, TypeScript and Vite.
- Use Tailwind CSS and shadcn/ui where appropriate.
- Use React Router for application navigation.
- Keep application modules independent.
- Implement Film Negative Viewer as the only functional tool in this release.
- Keep Screen Light as a future integration point.
- Do not create a mock implementation of Screen Light.
- Do not introduce a backend.
- Do not install unnecessary libraries.
- Do not implement features outside the MVP scope.
- Handle camera permissions and media stream cleanup correctly.
- Ensure the application works on mobile browsers.
- Prefer small, reusable components over large monolithic components.

After implementation:

1. Run TypeScript checks.
2. Run the production build.
3. Resolve build and runtime errors.
4. Verify all MVP acceptance criteria.
5. Report implemented functionality, known limitations and any outstanding issues.

**Important:** Do not start by generating the entire application in one step. Work incrementally, following the development phases defined in this PRD. Preserve the existing repository configuration unless a change is technically necessary.

---

## 13. Definition of Done

The SPYBOX Fotolab MVP is complete when:

- The application has a functional home screen.
- The Film Negative Viewer can access and display the device camera.
- The camera preview is inverted in real time.
- The user can capture a preview for review and resume the live feed to retake it.
- The user can switch cameras where supported.
- The application handles permissions and camera errors.
- The application works responsively on mobile and desktop.
- The Screen Light module remains ready for future integration.
- The production build completes successfully.
- All MVP acceptance criteria are satisfied.
