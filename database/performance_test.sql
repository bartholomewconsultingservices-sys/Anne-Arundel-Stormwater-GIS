
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Spatial Query Performance Testing
-- ==========================================

USE StormwaterGIS;
GO

-- Enable performance statistics

SET STATISTICS IO ON;
SET STATISTICS TIME ON;

-- Retrieve the western watershed geometry

DECLARE @Watershed GEOMETRY;

SELECT @Watershed = SpatialGeometry
FROM dbo.Watersheds_Test
WHERE SourceObjectID = 2001;

-- Find intersecting stormwater pipes

SELECT
    PipeID,
    AssetName,
    Material,
    SpatialGeometry

FROM dbo.StormwaterPipes_Test

WHERE SpatialGeometry.STIntersects(
    @Watershed
) = 1;

-- Disable performance statistics

SET STATISTICS IO OFF;
SET STATISTICS TIME OFF;
GO
