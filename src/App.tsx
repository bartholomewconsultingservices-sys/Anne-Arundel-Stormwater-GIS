

import { useEffect, useRef } from "react";

import Map from "@arcgis/core/Map.js";
import MapView from "@arcgis/core/views/MapView.js";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";
import GroupLayer from "@arcgis/core/layers/GroupLayer.js";
import LayerList from "@arcgis/core/widgets/LayerList.js";
import Legend from "@arcgis/core/widgets/Legend.js";

import "@arcgis/core/assets/esri/themes/light/main.css";
import "./App.css";

// ==========================================
// ANNE ARUNDEL COUNTY REST API ENDPOINTS
// ==========================================

const BASE_URL =
  "https://gis.aacounty.org/arcgis/rest/services/OpenData";

const ENVIRONMENT_URL =
  `${BASE_URL}/Environment_OpenData/FeatureServer`;

const STORMWATER_URL =
  `${BASE_URL}/Utility_Stormwater_OpenData/MapServer`;

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // ======================================
    // 1. STORMWATER PIPES
    // ======================================

    const stormPipes = new FeatureLayer({
      url: `${STORMWATER_URL}/5`,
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
              { fieldName: "FEATURE_ID", label: "Asset ID" },
              { fieldName: "MATERIAL", label: "Pipe Material" },
              { fieldName: "LENGTH", label: "Pipe Length" },
              { fieldName: "STREET", label: "Street" },
              { fieldName: "CITY", label: "City" },
              {
                fieldName: "INSTALLATION_YEAR",
                label: "Installation Year"
              }
            ]
          }
        ]
      }
    });

    // ======================================
    // 2. STORMWATER MANAGEMENT FACILITIES
    // ======================================

    const bmpPolygons = new FeatureLayer({
      url: `${ENVIRONMENT_URL}/36`,
      title: "Restoration BMP Polygons",
      visible: false,
      minScale: 0,
      outFields: ["*"],

      renderer: {
        type: "simple",
        symbol: {
          type: "simple-fill",
          color: [147, 51, 234, 0.25],
          outline: {
            color: "#9333EA",
            width: 1.5
          }
        }
      }
    });

    const bmpPoints = new FeatureLayer({
      url: `${ENVIRONMENT_URL}/35`,
      title: "Restoration BMP Points",
      visible: false,
      minScale: 0,
      outFields: ["*"],

      renderer: {
        type: "simple",
        symbol: {
          type: "simple-marker",
          color: "#9333EA",
          size: 8,
          outline: {
            color: "#FFFFFF",
            width: 1
          }
        }
      }
    });

    // ======================================
    // 3. STREAMS AND CREEKS
    // ======================================

    const streams = new FeatureLayer({
      url: `${ENVIRONMENT_URL}/9`,
      title: "Streams and Creeks",
      visible: false,
      minScale: 0,
      outFields: ["*"],

      renderer: {
        type: "simple",
        symbol: {
          type: "simple-line",
          color: "#0891B2",
          width: 2
        }
      }
    });

    // ======================================
    // 4. OPEN WATER
    // ======================================

    const openWater = new FeatureLayer({
      url: `${ENVIRONMENT_URL}/8`,
      title: "Open Water",
      visible: false,
      minScale: 0,
      outFields: ["*"],

      renderer: {
        type: "simple",
        symbol: {
          type: "simple-fill",
          color: [96, 165, 250, 0.5],
          outline: {
            color: "#2563EB",
            width: 1
          }
        }
      }
    });

    // ======================================
    // 5. WATERSHEDS
    // ======================================

    const watersheds = new FeatureLayer({
      url: `${ENVIRONMENT_URL}/10`,
      title: "Watershed Boundaries",
      visible: false,
      minScale: 0,
      outFields: ["*"],

      renderer: {
        type: "simple",
        symbol: {
          type: "simple-fill",
          color: [161, 98, 7, 0.05],
          outline: {
            color: "#A16207",
            width: 2
          }
        }
      }
    });

    // ======================================
    // 6. SUBWATERSHEDS
    // ======================================

    const subwatersheds = new FeatureLayer({
      url: `${ENVIRONMENT_URL}/43`,
      title: "Subwatershed Boundaries",
      visible: false,
      minScale: 0,
      outFields: ["*"],

      renderer: {
        type: "simple",
        symbol: {
          type: "simple-fill",
          color: [22, 163, 74, 0.05],
          outline: {
            color: "#16A34A",
            width: 1.5,
            style: "dash"
          }
        }
      }
    });

    // ======================================
    // 7. ORGANIZE LAYERS INTO GROUPS
    // ======================================

    const infrastructureGroup = new GroupLayer({
      title: "Stormwater Infrastructure",
      visible: true,
      visibilityMode: "independent",
      layers: [stormPipes]
    });

    const managementGroup = new GroupLayer({
      title: "Stormwater Management",
      visible: true,
      visibilityMode: "independent",
      layers: [bmpPolygons, bmpPoints]
    });

    const hydrologyGroup = new GroupLayer({
      title: "Hydrology & Watersheds",
      visible: true,
      visibilityMode: "independent",
      layers: [
        watersheds,
        subwatersheds,
        openWater,
        streams
      ]
    });

    // ======================================
    // 8. CREATE THE MAP
    // ======================================

    const map = new Map({
      basemap: "gray-vector",
      layers: [
        hydrologyGroup,
        managementGroup,
        infrastructureGroup
      ]
    });

    // ======================================
    // 9. CREATE THE MAP VIEW
    // ======================================

    const view = new MapView({
      container: mapRef.current,
      map: map,
      center: [-76.55, 39.02],
      zoom: 15,
      popupEnabled: true
    });

    // ======================================
    // 10. MAP WIDGETS
    // ======================================

    const layerList = new LayerList({
      view: view
    });

    const legend = new Legend({
      view: view
    });

    view.ui.add(layerList, "top-right");
    view.ui.add(legend, "bottom-left");

    // ======================================
    // 11. VERIFY REST API CONNECTIONS
    // ======================================

    const allLayers = [
      stormPipes,
      bmpPolygons,
      bmpPoints,
      streams,
      openWater,
      watersheds,
      subwatersheds
    ];

    allLayers.forEach((layer) => {
      layer.load()
        .then(async () => {
          if (view.destroyed) return;

          // Generate pop-ups from the service schema
          // when a custom pop-up has not been defined.

          if (!layer.popupTemplate) {
            layer.popupTemplate =
              layer.createPopupTemplate();
          }

          console.log(`${layer.title} loaded successfully`);

          const count = await layer.queryFeatureCount({
            where: "1=1"
          });

          console.log(`${layer.title}: ${count} records`);
        })
        .catch((error) => {
          console.error(
            `Error loading ${layer.title}:`,
            error
          );
        });
    });

    // ======================================
    // 12. CLEANUP
    // ======================================

    return () => {
      view.destroy();
    };

  }, []);

  // ========================================
  // APPLICATION USER INTERFACE
  // ========================================

  return (
    <div className="application">
      <header>
        <h1>
          Stormwater Infrastructure & Watershed Management System
        </h1>

        <p>
          Anne Arundel County | Bartholomew Consulting Services
        </p>
      </header>

      <div ref={mapRef} className="map-container" />
    </div>
  );
}

export default App;
