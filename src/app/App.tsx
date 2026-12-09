import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../features/home/HomePage";
import FilmNegativeViewerPage from "../features/film-negative-viewer/FilmNegativeViewerPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/film-negative-viewer" element={<FilmNegativeViewerPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
