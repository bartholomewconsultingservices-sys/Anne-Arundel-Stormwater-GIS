
// ==========================================
// BCS STORMWATER GIS PROJECT
// REST API Layer Validation Utility
// ==========================================

import type FeatureLayer from
  "@arcgis/core/layers/FeatureLayer.js";

// ==========================================
// VALIDATE INDIVIDUAL GIS LAYER
// ==========================================

export async function validateLayer(
  layer: FeatureLayer,
  isDisposed: () => boolean
): Promise<void> {

  try {

    await layer.load();

    if (isDisposed()) return;

    // Generate default popup when needed

    if (!layer.popupTemplate) {

      layer.popupTemplate =
        layer.createPopupTemplate();

    }

    console.log(
      `${layer.title} loaded successfully`
    );

    // Query total source records

    const count =
      await layer.queryFeatureCount({
        where: "1=1"
      });

    if (!isDisposed()) {

      console.log(
        `${layer.title}: ${count} records`
      );

    }

  } catch (error) {

    if (!isDisposed()) {

      console.error(
        `Error loading ${layer.title}:`,
        error
      );

    }

  }

}

// ==========================================
// VALIDATE ALL GIS LAYERS
// ==========================================

export async function validateAllLayers(
  layers: FeatureLayer[],
  isDisposed: () => boolean
): Promise<void> {

  await Promise.all(
    layers.map((layer) =>
      validateLayer(layer, isDisposed)
    )
  );

  if (!isDisposed()) {

    console.log(
      "GIS layer validation checks completed."
    );

  }

}
