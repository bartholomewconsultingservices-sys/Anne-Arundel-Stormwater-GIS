
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Database Indexes
-- ==========================================

USE StormwaterGIS;
GO

-- ==========================================
-- 1. STORMWATER PIPE SPATIAL INDEX
-- ==========================================

IF NOT EXISTS
(
    SELECT 1
    FROM sys.indexes
    WHERE name = 'SIX_StormwaterPipes_Geometry'
    AND object_id =
        OBJECT_ID('dbo.StormwaterPipes_Test')
)
BEGIN

    CREATE SPATIAL INDEX
        SIX_StormwaterPipes_Geometry

    ON dbo.StormwaterPipes_Test
        (SpatialGeometry)

    USING GEOMETRY_AUTO_GRID

    WITH
    (
        BOUNDING_BOX =
        (
            -76.56,
             39.01,
            -76.54,
             39.03
        )
    );

END;
GO

-- ==========================================
-- 2. WATERSHED SPATIAL INDEX
-- ==========================================

IF NOT EXISTS
(
    SELECT 1
    FROM sys.indexes
    WHERE name = 'SIX_Watersheds_Geometry'
    AND object_id =
        OBJECT_ID('dbo.Watersheds_Test')
)
BEGIN

    CREATE SPATIAL INDEX
        SIX_Watersheds_Geometry

    ON dbo.Watersheds_Test
        (SpatialGeometry)

    USING GEOMETRY_AUTO_GRID

    WITH
    (
        BOUNDING_BOX =
        (
            -76.56,
             39.01,
            -76.54,
             39.03
        )
    );

END;
GO

-- ==========================================
-- 3. PIPE MATERIAL INDEX
-- ==========================================

IF NOT EXISTS
(
    SELECT 1
    FROM sys.indexes
    WHERE name = 'IX_StormwaterPipes_Material'
    AND object_id =
        OBJECT_ID('dbo.StormwaterPipes_Test')
)
BEGIN

    CREATE NONCLUSTERED INDEX
        IX_StormwaterPipes_Material

    ON dbo.StormwaterPipes_Test
        (Material);

END;
GO

-- ==========================================
-- 4. INSPECTION HISTORY INDEX
-- ==========================================

IF NOT EXISTS
(
    SELECT 1
    FROM sys.indexes
    WHERE name = 'IX_Inspections_PipeDate'
    AND object_id =
        OBJECT_ID('dbo.Inspections_Test')
)
BEGIN

    CREATE NONCLUSTERED INDEX
        IX_Inspections_PipeDate

    ON dbo.Inspections_Test
    (
        PipeID,
        InspectionDate DESC,
        InspectionID DESC
    )

    INCLUDE
    (
        ConditionRating,
        Comments
    );

END;
GO
