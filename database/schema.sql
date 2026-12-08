
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Spatial Database Schema
-- ==========================================

USE StormwaterGIS;
GO

IF OBJECT_ID('dbo.StormwaterPipes_Test', 'U') IS NULL
BEGIN

    CREATE TABLE dbo.StormwaterPipes_Test (

        PipeID INT IDENTITY(1,1)
            PRIMARY KEY,

        SourceObjectID INT
            NOT NULL UNIQUE,

        AssetName VARCHAR(100),

        Material VARCHAR(100),

        PipeLength DECIMAL(12,2),

        SpatialGeometry GEOMETRY
            NOT NULL,

        CreatedDate DATETIME2
            DEFAULT SYSUTCDATETIME(),

        CONSTRAINT CK_TestPipeLength
            CHECK (PipeLength >= 0),

        CONSTRAINT CK_TestGeometryType
            CHECK (
                SpatialGeometry.STGeometryType()
                = 'LineString'
            ),

        CONSTRAINT CK_TestSpatialReference
            CHECK (
                SpatialGeometry.STSrid = 4326
            )

    );

END;
GO
