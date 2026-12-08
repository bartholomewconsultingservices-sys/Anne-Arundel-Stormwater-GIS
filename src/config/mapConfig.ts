
// ==========================================
// BCS STORMWATER GIS PROJECT
// Map Configuration
// This file controls our application's initial map location, zoom level, basemap, widget positions, and branding.
// ==========================================

export const MAP_CONFIG = {
  basemap: "gray-vector",

  center: [-76.55, 39.02] as [number, number],

  zoom: 15,

  popupEnabled: true
};

export const WIDGET_POSITIONS = {
  layerList: "top-right",
  legend: "bottom-left"
} as const;

export const APP_CONFIG = {
  title:
    "Stormwater Infrastructure & Watershed Management System",

  subtitle:
    "Anne Arundel County | Bartholomew Consulting Services"
};
