
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Simulated Watershed Polygons
-- ==========================================

USE StormwaterGIS;
GO

INSERT INTO dbo.Watersheds_Test
(
    SourceObjectID,
    WatershedName,
    Description,
    SpatialGeometry
)

SELECT
    s.SourceObjectID,
    s.WatershedName,
    s.Description,
    geometry::STGeomFromText(s.WKT, 4326)

FROM
(
    VALUES

    (
        2001,
        'Test Watershed A',
        'Simulated western drainage basin',

        'POLYGON((
            -76.5510 39.0195,
            -76.5485 39.0195,
            -76.5485 39.0225,
            -76.5510 39.0225,
            -76.5510 39.0195
        ))'
    ),

    (
        2002,
        'Test Watershed B',
        'Simulated eastern drainage basin',

        'POLYGON((
            -76.5485 39.0195,
            -76.5470 39.0195,
            -76.5470 39.0225,
            -76.5485 39.0225,
            -76.5485 39.0195
        ))'
    )

) AS s
(
    SourceObjectID,
    WatershedName,
    Description,
    WKT
)

WHERE NOT EXISTS
(
    SELECT 1
    FROM dbo.Watersheds_Test AS w
    WHERE w.SourceObjectID = s.SourceObjectID
);

GO


SELECT
    WatershedName,
    SpatialGeometry
FROM dbo.Watersheds_Test;