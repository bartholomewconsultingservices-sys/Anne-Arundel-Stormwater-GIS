
// ==========================================
// BCS STORMWATER GIS PROJECT
// Stormwater Management Layers
// ==========================================

import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";

import { API_ENDPOINTS } from "../config/apiEndpoints";

// ==========================================
// RESTORATION BMP POLYGONS
// ==========================================

export function createBMPPolygonsLayer(): FeatureLayer {
  return new FeatureLayer({
    url: API_ENDPOINTS.bmpPolygons,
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
}

// ==========================================
// RESTORATION BMP POINTS
// ==========================================

export function createBMPPointsLayer(): FeatureLayer {
  return new FeatureLayer({
    url: API_ENDPOINTS.bmpPoints,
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
}
