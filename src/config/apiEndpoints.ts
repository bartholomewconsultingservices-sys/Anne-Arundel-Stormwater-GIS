
// ==========================================
// BCS STORMWATER GIS PROJECT
// Anne Arundel County REST API Configuration
// centralized configuration file that manages every GIS REST API URL endpoint currently used by our application.
// If the county changes a REST service URL in the future, we only need to update our configuration file.
// ==========================================

export const BASE_URL =
  "https://gis.aacounty.org/arcgis/rest/services/OpenData";

export const ENVIRONMENT_URL =
  `${BASE_URL}/Environment_OpenData/FeatureServer`;

export const STORMWATER_URL =
  `${BASE_URL}/Utility_Stormwater_OpenData/MapServer`;

// ==========================================
// GIS DATA LAYER ENDPOINTS
// ==========================================

export const API_ENDPOINTS = {
  stormPipes: `${STORMWATER_URL}/5`,

  bmpPoints: `${ENVIRONMENT_URL}/35`,

  bmpPolygons: `${ENVIRONMENT_URL}/36`,

  streams: `${ENVIRONMENT_URL}/9`,

  openWater: `${ENVIRONMENT_URL}/8`,

  watersheds: `${ENVIRONMENT_URL}/10`,

  subwatersheds: `${ENVIRONMENT_URL}/43`
} as const;
