
// ==========================================
// BCS STORMWATER GIS PROJECT
// Interactive GIS Map Component
// ==========================================

import { useEffect, useRef } from "react";
import { validateAllLayers } from "../utils/layerValidation";
import Map from "@arcgis/core/Map.js";
import MapView from "@arcgis/core/views/MapView.js";

import LayerList from "@arcgis/core/widgets/LayerList.js";
import Legend from "@arcgis/core/widgets/Legend.js";

import {
  MAP_CONFIG,
  WIDGET_POSITIONS
} from "../config/mapConfig";

import {
  createLayerGroups
} from "../layers/layerGroups";

import "@arcgis/core/assets/esri/themes/light/main.css";



// ==========================================
// MAP COMPONENT
// ==========================================

function MapComponent() {

  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    if (!mapRef.current) return;

    let disposed = false;

    // ======================================
    // 1. CREATE GIS LAYERS
    // ======================================

    const {
      infrastructureGroup,
      managementGroup,
      hydrologyGroup,
      allLayers
    } = createLayerGroups();

    // ======================================
    // 2. CREATE MAP
    // ======================================

    const map = new Map({
      basemap: MAP_CONFIG.basemap,

      layers: [
        hydrologyGroup,
        managementGroup,
        infrastructureGroup
      ]
    });

    // ======================================
    // 3. CREATE MAP VIEW
    // ======================================

    const view = new MapView({
      container: mapRef.current,
      map: map,
      center: MAP_CONFIG.center,
      zoom: MAP_CONFIG.zoom,
      popupEnabled: MAP_CONFIG.popupEnabled
    });

    // ======================================
    // 4. CREATE MAP WIDGETS
    // ======================================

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

    // ======================================
    // 5. VALIDATE GIS REST SERVICES
    // ======================================


        void validateAllLayers(
        allLayers,
        () => disposed
        );

    // ======================================
    // 6. MAP LIFECYCLE CLEANUP
    // ======================================

    return () => {

      disposed = true;

      view.destroy();

    };

  }, []);

  // ========================================
  // MAP USER INTERFACE
  // ========================================

  return (
    <div
      ref={mapRef}
      className="map-container"
    />
  );
}

export default MapComponent;
