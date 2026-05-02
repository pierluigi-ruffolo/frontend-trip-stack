import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DefaultLayouts from "./layout/DefaultLayouts";
import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayouts />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
