
// ==========================================
// BCS STORMWATER GIS PROJECT
// Hydrology and Watershed Layers
// ==========================================

import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";

import { API_ENDPOINTS } from "../config/apiEndpoints";

// ==========================================
// STREAMS AND CREEKS
// ==========================================

export function createStreamsLayer(): FeatureLayer {

  return new FeatureLayer({
    url: API_ENDPOINTS.streams,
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
}

// ==========================================
// OPEN WATER
// ==========================================

export function createOpenWaterLayer(): FeatureLayer {

  return new FeatureLayer({
    url: API_ENDPOINTS.openWater,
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
}

// ==========================================
// WATERSHED BOUNDARIES
// ==========================================

export function createWatershedsLayer(): FeatureLayer {

  return new FeatureLayer({
    url: API_ENDPOINTS.watersheds,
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
}

// ==========================================
// SUBWATERSHED BOUNDARIES
// ==========================================

export function createSubwatershedsLayer(): FeatureLayer {
  return new FeatureLayer({
    url: API_ENDPOINTS.subwatersheds,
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
}
