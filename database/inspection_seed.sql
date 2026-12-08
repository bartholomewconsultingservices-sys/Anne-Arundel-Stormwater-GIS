
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Simulated Infrastructure Inspections
-- ==========================================

USE StormwaterGIS;
GO

INSERT INTO dbo.Inspections_Test
(
    PipeID,
    InspectionDate,
    ConditionRating,
    InspectorName,
    Comments
)

SELECT
    p.PipeID,
    s.InspectionDate,
    s.ConditionRating,
    s.InspectorName,
    s.Comments

FROM
(
    VALUES

    (1001, '2024-06-15', 5,
     'Inspector A', 'Excellent condition'),

    (1001, '2025-06-15', 4,
     'Inspector A', 'Minor sediment buildup'),

    (1001, '2026-06-15', 2,
     'Inspector B', 'Significant deterioration'),

    (1002, '2025-07-10', 4,
     'Inspector B', 'Good condition'),

    (1002, '2026-07-10', 3,
     'Inspector A', 'Partial obstruction'),

    (1003, '2025-08-20', 5,
     'Inspector A', 'No visible defects'),

    (1003, '2026-08-20', 4,
     'Inspector B', 'Minor surface wear'),

    (1004, '2025-09-12', 3,
     'Inspector B', 'Moderate corrosion'),

    (1004, '2026-09-12', 1,
     'Inspector A', 'Major structural damage')

) AS s
(
    SourceObjectID,
    InspectionDate,
    ConditionRating,
    InspectorName,
    Comments
)

INNER JOIN dbo.StormwaterPipes_Test AS p
    ON p.SourceObjectID = s.SourceObjectID

WHERE NOT EXISTS
(
    SELECT 1
    FROM dbo.Inspections_Test AS i
    WHERE i.PipeID = p.PipeID
      AND i.InspectionDate =
          CONVERT(DATE, s.InspectionDate)
);

GO
