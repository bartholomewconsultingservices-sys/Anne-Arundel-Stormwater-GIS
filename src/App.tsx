
import { useEffect, useRef } from "react";

import Map from "@arcgis/core/Map.js";
import MapView from "@arcgis/core/views/MapView.js";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";

import "@arcgis/core/assets/esri/themes/light/main.css";
import "./App.css";

function App() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const stormPipes = new FeatureLayer({
      url: "https://gis.aacounty.org/arcgis/rest/services/OpenData/Utility_Stormwater_OpenData/MapServer/5",
      title: "Stormwater Pipes",
      outFields: ["*"],
      popupTemplate: {
        title: "Stormwater Pipe",
        content: [
          {
            type: "fields"
          }
        ]
      }
    });

    const map = new Map({
      basemap: "gray-vector",
      layers: [stormPipes]
    });

    const view = new MapView({
      container: mapRef.current,
      map: map,
      center: [-76.55, 39.02],
      zoom: 12
    });

    return () => {
      view.destroy();
    };
  }, []);

  return (
    <div className="application">
      <header>
        <h1>Stormwater Infrastructure Management System</h1>
        <p>Anne Arundel County | Independent GIS Portfolio Project</p>
      </header>

      <div ref={mapRef} className="map-container" />
    </div>
  );
}

export default App;
