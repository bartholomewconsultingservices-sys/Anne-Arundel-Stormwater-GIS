
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Watershed Spatial Database Schema
-- ==========================================

USE StormwaterGIS;
GO

IF OBJECT_ID('dbo.Watersheds_Test', 'U') IS NULL
BEGIN

    CREATE TABLE dbo.Watersheds_Test
    (
        WatershedID INT IDENTITY(1,1)
            PRIMARY KEY,

        SourceObjectID INT
            NOT NULL UNIQUE,

        WatershedName VARCHAR(100)
            NOT NULL,

        Description VARCHAR(500),

        SpatialGeometry GEOMETRY
            NOT NULL,

        CreatedDate DATETIME2
            DEFAULT SYSUTCDATETIME(),

        CONSTRAINT CK_WatershedGeometryType
            CHECK (
                SpatialGeometry.STGeometryType()
                IN ('Polygon', 'MultiPolygon')
            ),

        CONSTRAINT CK_WatershedSRID
            CHECK (
                SpatialGeometry.STSrid = 4326
            ),

        CONSTRAINT CK_WatershedGeometryValid
            CHECK (
                SpatialGeometry.STIsValid() = 1
            )
    );

END;
GO
