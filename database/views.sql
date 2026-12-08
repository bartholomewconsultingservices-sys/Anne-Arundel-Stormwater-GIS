
USE StormwaterGIS;
GO

CREATE OR ALTER VIEW dbo.vw_LatestPipeInspection
AS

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
    p.PipeID,
    p.AssetName,
    p.Material,
    p.PipeLength,
    p.SpatialGeometry,

    r.InspectionDate,
    r.ConditionRating,
    r.Comments,

    CASE
        WHEN r.ConditionRating = 5
            THEN 'Excellent'
        WHEN r.ConditionRating = 4
            THEN 'Good'
        WHEN r.ConditionRating = 3
            THEN 'Fair'
        WHEN r.ConditionRating = 2
            THEN 'Poor'
        WHEN r.ConditionRating = 1
            THEN 'Critical'
        ELSE 'Not Inspected'
    END AS ConditionStatus

FROM dbo.StormwaterPipes_Test AS p

LEFT JOIN RankedInspections AS r
    ON p.PipeID = r.PipeID
    AND r.InspectionRank = 1;

GO
