import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MapCampusView from "./components/mapview";
import CanteensPage from "./pages/CanteensPage";
import HostelsPage from "./pages/HostelsPage";
import LibraryPage from "./pages/LibraryPage";
import EventsPage from "./pages/EventsPage";
import TemplesPage from "./pages/TemplesPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<MapCampusView />} />
      
        <Route path="/canteens" element={<CanteensPage />} />
        <Route path="/hostels" element={<HostelsPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/temples" element={<TemplesPage />} />
      </Routes>
    </Router>
  );
}

export default App;