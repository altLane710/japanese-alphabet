import { BrowserRouter, Route, Routes } from "react-router";

import HomePage from "@/pages/HomePage";
import HiraganaPage from "@/pages/HiraganaPage";
import StudySessionPage from "@/pages/StudySessionPage";

import App from "./App";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="hiragana" element={<HiraganaPage />} />
          <Route path="study-session" element={<StudySessionPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
