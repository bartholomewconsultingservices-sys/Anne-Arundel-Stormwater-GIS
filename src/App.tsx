
// ==========================================
// BCS STORMWATER GIS PROJECT
// Main Application Component
// ==========================================

import Header from "./components/Header";
import MapComponent from "./components/MapComponent";

import "./App.css";

function App() {
  return (
    <div className="application">
      <Header />
      <MapComponent />
    </div>
  );
}

export default App;

