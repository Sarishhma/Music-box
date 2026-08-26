import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import './features/MusicBox/styles/musicbox.css';
import { MusicBoxPlayer } from "./features/pages/MusicBoxPlayerPage";

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p>Loading page ...</p>}>
        <Routes>
          <Route path="/" element={<MusicBoxPlayer />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
