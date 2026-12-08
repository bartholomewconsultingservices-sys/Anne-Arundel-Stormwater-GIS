USE StormwaterGIS;
GO

-- Retrieve pipes with matching inspections

SELECT
    p.AssetName,
    p.Material,
    i.InspectionDate,
    i.ConditionRating,
    i.Comments

FROM dbo.StormwaterPipes_Test AS p

INNER JOIN dbo.Inspections_Test AS i
    ON p.PipeID = i.PipeID

ORDER BY
    p.AssetName,
    i.InspectionDate;

    -- Retrieve all pipes, including uninspected pipes

SELECT
    p.AssetName,
    p.Material,
    i.InspectionDate,
    i.ConditionRating

FROM dbo.StormwaterPipes_Test AS p

LEFT JOIN dbo.Inspections_Test AS i
    ON p.PipeID = i.PipeID

ORDER BY
    p.AssetName,
    i.InspectionDate;

    -- Find pipes that have never been inspected

SELECT
    p.PipeID,
    p.AssetName,
    p.Material,
    p.SpatialGeometry

FROM dbo.StormwaterPipes_Test AS p

LEFT JOIN dbo.Inspections_Test AS i
    ON p.PipeID = i.PipeID

WHERE i.InspectionID IS NULL;

-- Rank inspections from newest to oldest

WITH RankedInspections AS
(
    SELECT
        InspectionID,
        PipeID,
        InspectionDate,
        ConditionRating,
        Comments,

        ROW_NUMBER() OVER
        (
            PARTITION BY PipeID

            ORDER BY
                InspectionDate DESC,
                InspectionID DESC
        ) AS InspectionRank

    FROM dbo.Inspections_Test
)

SELECT
    p.AssetName,
    p.Material,
    r.InspectionDate,
    r.ConditionRating,
    r.Comments,
    p.SpatialGeometry

FROM dbo.StormwaterPipes_Test AS p

LEFT JOIN RankedInspections AS r
    ON p.PipeID = r.PipeID
    AND r.InspectionRank = 1;