import { useEffect, useRef } from "react";
import Map from "@arcgis/core/Map.js";
import MapView from "@arcgis/core/views/MapView.js";
import LayerList from "@arcgis/core/widgets/LayerList.js";
import Legend from "@arcgis/core/widgets/Legend.js";

import {
  MAP_CONFIG,
  WIDGET_POSITIONS,
  APP_CONFIG
} from "./config/mapConfig";

import { createLayerGroups } from "./layers/layerGroups";

import "@arcgis/core/assets/esri/themes/light/main.css";
import "./App.css";

// ==========================================
// BCS STORMWATER GIS APPLICATION
// ==========================================

function App() {

  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    if (!mapRef.current) return;

    let disposed = false;

    // Create GIS layers and thematic groups

    const {
      infrastructureGroup,
      managementGroup,
      hydrologyGroup,
      allLayers
    } = createLayerGroups();

    // Create map

    const map = new Map({
      basemap: MAP_CONFIG.basemap,

      layers: [
        hydrologyGroup,
        managementGroup,
        infrastructureGroup
      ]
    });

    // Create map view

    const view = new MapView({
      container: mapRef.current,
      map: map,
      center: MAP_CONFIG.center,
      zoom: MAP_CONFIG.zoom,
      popupEnabled: MAP_CONFIG.popupEnabled
    });

    // Create widgets

    const layerList = new LayerList({
      view: view
    });

    const legend = new Legend({
      view: view
    });

    view.ui.add(
      layerList,
      WIDGET_POSITIONS.layerList
    );

    view.ui.add(
      legend,
      WIDGET_POSITIONS.legend
    );

    // Verify GIS REST API connections

    allLayers.forEach((layer) => {

      layer.load()

        .then(async () => {

          if (disposed) return;

          if (!layer.popupTemplate) {
            layer.popupTemplate =
              layer.createPopupTemplate();
          }

          console.log(
            `${layer.title} loaded successfully`
          );

          const count =
            await layer.queryFeatureCount({
              where: "1=1"
            });

          if (!disposed) {
            console.log(
              `${layer.title}: ${count} records`
            );
          }

        })

        .catch((error) => {

          if (!disposed) {
            console.error(
              `Error loading ${layer.title}:`,
              error
            );
          }

        });

    });

    // Clean up map when component unmounts

    return () => {
      disposed = true;
      view.destroy();
    };

  }, []);

  // Application user interface

  return (
    <div className="application">

      <header>
        <h1>{APP_CONFIG.title}</h1>
        <p>{APP_CONFIG.subtitle}</p>
      </header>

      <div
        ref={mapRef}
        className="map-container"
      />

    </div>
  );
}

export default App;
