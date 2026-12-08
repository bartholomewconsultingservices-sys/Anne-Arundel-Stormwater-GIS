
// ==========================================
// BCS STORMWATER GIS PROJECT
// Thematic GIS Layer Groups
// ==========================================

import GroupLayer from "@arcgis/core/layers/GroupLayer.js";

import { createStormPipesLayer } from "./stormwaterLayers";

import {
  createBMPPolygonsLayer,
  createBMPPointsLayer
} from "./managementLayers";

import {
  createStreamsLayer,
  createOpenWaterLayer,
  createWatershedsLayer,
  createSubwatershedsLayer
} from "./hydrologyLayers";

// ==========================================
// CREATE APPLICATION GIS LAYERS
// ==========================================

export function createLayerGroups() {

  // Create individual GIS layers

  const stormPipes = createStormPipesLayer();

  const bmpPolygons = createBMPPolygonsLayer();
  const bmpPoints = createBMPPointsLayer();

  const streams = createStreamsLayer();
  const openWater = createOpenWaterLayer();
  const watersheds = createWatershedsLayer();
  const subwatersheds = createSubwatershedsLayer();

  // ========================================
  // STORMWATER INFRASTRUCTURE GROUP
  // ========================================

  const infrastructureGroup = new GroupLayer({
    title: "Stormwater Infrastructure",
    visible: true,
    visibilityMode: "independent",

    layers: [
      stormPipes
    ]
  });

  // ========================================
  // STORMWATER MANAGEMENT GROUP
  // ========================================

  const managementGroup = new GroupLayer({
    title: "Stormwater Management",
    visible: true,
    visibilityMode: "independent",

    layers: [
      bmpPolygons,
      bmpPoints
    ]
  });

  // ========================================
  // HYDROLOGY AND WATERSHED GROUP
  // ========================================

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

  // Collection of all individual layers
  // Used for REST API validation

  const allLayers = [
    stormPipes,
    bmpPolygons,
    bmpPoints,
    streams,
    openWater,
    watersheds,
    subwatersheds
  ];

  // Return both thematic groups and layers

  return {
    infrastructureGroup,
    managementGroup,
    hydrologyGroup,
    allLayers
  };
}
