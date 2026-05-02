import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DefaultLayouts from "./layout/DefaultLayouts";
import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";
import DetailPage from "./pages/DetailPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayouts />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destinations/:slug" element={<DetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
