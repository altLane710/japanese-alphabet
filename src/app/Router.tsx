import { BrowserRouter, Route, Routes } from "react-router";

import HomePage from "@/pages/HomePage";
import HiraganaPage from "@/pages/HiraganaPage";

import App from "./App";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="hiragana" element={<HiraganaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
