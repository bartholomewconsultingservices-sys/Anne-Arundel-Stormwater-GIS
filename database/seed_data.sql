
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Simulated Spatial Seed Data
-- ==========================================

USE StormwaterGIS;
GO

INSERT INTO dbo.StormwaterPipes_Test
(
    SourceObjectID,
    AssetName,
    Material,
    PipeLength,
    SpatialGeometry
)

SELECT
    s.SourceObjectID,
    s.AssetName,
    s.Material,
    s.PipeLength,
    geometry::STGeomFromText(s.WKT, 4326)

FROM
(
    VALUES

    (
        1001,
        'Test Pipe A',
        'Concrete',
        125.50,
        'LINESTRING(-76.5500 39.0200,
                    -76.5495 39.0205)'
    ),

    (
        1002,
        'Test Pipe B',
        'PVC',
        85.25,
        'LINESTRING(-76.5495 39.0205,
                    -76.5490 39.0210)'
    ),

    (
        1003,
        'Test Pipe C',
        'Concrete',
        210.75,
        'LINESTRING(-76.5490 39.0210,
                    -76.5480 39.0215)'
    ),

    (
        1004,
        'Test Pipe D',
        'Steel',
        150.00,
        'LINESTRING(-76.5495 39.0205,
                    -76.5500 39.0215)'
    ),

    (
        1005,
        'Test Pipe E',
        'PVC',
        95.80,
        'LINESTRING(-76.5480 39.0215,
                    -76.5475 39.0220)'
    )

) AS s
(
    SourceObjectID,
    AssetName,
    Material,
    PipeLength,
    WKT
)

WHERE NOT EXISTS
(
    SELECT 1
    FROM dbo.StormwaterPipes_Test AS p
    WHERE p.SourceObjectID = s.SourceObjectID
);

GO
