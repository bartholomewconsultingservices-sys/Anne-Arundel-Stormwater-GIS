
import { useEffect, useRef } from "react";

import Map from "@arcgis/core/Map.js";
import MapView from "@arcgis/core/views/MapView.js";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";
import LayerList from "@arcgis/core/widgets/LayerList.js";
import Legend from "@arcgis/core/widgets/Legend.js";

import "@arcgis/core/assets/esri/themes/light/main.css";
import "./App.css";

function App() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const stormPipes = new FeatureLayer({
      url: "https://gis.aacounty.org/arcgis/rest/services/OpenData/Utility_Stormwater_OpenData/MapServer/5",

      title: "Stormwater Pipes",

      visible: true,
      minScale: 0,
      maxScale: 0,

      outFields: ["*"],

      renderer: {
        type: "simple",
        symbol: {
          type: "simple-line",
          color: "#0077FF",
          width: 2.5
        }
      },

      popupTemplate: {
        title: "Stormwater Pipe: {NAME_NUMBER}",
        content: [
          {
            type: "fields",
            fieldInfos: [
              {
                fieldName: "FEATURE_ID",
                label: "Asset ID"
              },
              {
                fieldName: "MATERIAL",
                label: "Pipe Material"
              },
              {
                fieldName: "LENGTH",
                label: "Pipe Length"
              },
              {
                fieldName: "STREET",
                label: "Street"
              },
              {
                fieldName: "CITY",
                label: "City"
              },
              {
                fieldName: "INSTALLATION_YEAR",
                label: "Installation Year"
              }
            ]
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
      zoom: 15
    });

    const layerList = new LayerList({
      view: view
    });

    const legend = new Legend({
      view: view
    });

    view.ui.add(layerList, "top-right");
    view.ui.add(legend, "bottom-left");

    stormPipes.load()
      .then(async () => {
        console.log("Stormwater layer loaded successfully");

        const count = await stormPipes.queryFeatureCount();

        console.log("Stormwater pipe count:", count);
      })
      .catch((error) => {
        console.error("Stormwater layer error:", error);
      });

    return () => {
      view.destroy();
    };
  }, []);

  return (
    <div className="application">
      <header>
        <h1>Stormwater Infrastructure Management System</h1>
        <p>
          Anne Arundel County | Bartholomew Consulting Services
        </p>
      </header>

      <div ref={mapRef} className="map-container" />
    </div>
  );
}

export default App;
