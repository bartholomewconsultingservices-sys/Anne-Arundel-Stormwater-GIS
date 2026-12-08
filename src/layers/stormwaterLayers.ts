
// ==========================================
// BCS STORMWATER GIS PROJECT
// Stormwater Infrastructure Layers
// ==========================================

import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";

import { API_ENDPOINTS } from "../config/apiEndpoints";

// ==========================================
// CREATE STORMWATER PIPES LAYER
// ==========================================

export function createStormPipesLayer(): FeatureLayer {

  return new FeatureLayer({
    url: API_ENDPOINTS.stormPipes,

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
}
