
USE StormwaterGIS;
GO

-- Identify pipes intersecting each watershed

SELECT
    p.AssetName,
    p.Material,
    w.WatershedName

FROM dbo.StormwaterPipes_Test AS p

INNER JOIN dbo.Watersheds_Test AS w

    ON p.SpatialGeometry.STIntersects(
        w.SpatialGeometry
    ) = 1

ORDER BY
    w.WatershedName,
    p.AssetName;

SELECT
    p.AssetName,
    w.WatershedName

FROM dbo.StormwaterPipes_Test AS p

INNER JOIN dbo.Watersheds_Test AS w

    ON w.SpatialGeometry.STContains(
        p.SpatialGeometry
    ) = 1

ORDER BY p.AssetName;

SELECT
    p.AssetName,

    COUNT(w.WatershedID)
        AS WatershedCount

FROM dbo.StormwaterPipes_Test AS p

INNER JOIN dbo.Watersheds_Test AS w

    ON p.SpatialGeometry.STIntersects(
        w.SpatialGeometry
    ) = 1

GROUP BY p.AssetName

HAVING COUNT(w.WatershedID) > 1;

SELECT
    AssetName AS FeatureName,
    SpatialGeometry
FROM dbo.StormwaterPipes_Test

UNION ALL

SELECT
    WatershedName AS FeatureName,
    SpatialGeometry
FROM dbo.Watersheds_Test;

SELECT
    w.WatershedName,
    p.AssetName,
    p.ConditionRating,
    p.ConditionStatus,
    p.Comments

FROM dbo.vw_LatestPipeInspection AS p

INNER JOIN dbo.Watersheds_Test AS w

    ON p.SpatialGeometry.STIntersects(
        w.SpatialGeometry
    ) = 1

WHERE p.ConditionRating <= 2;