
-- ==========================================
-- BCS STORMWATER GIS PROJECT
-- Relational Inspection Table
-- ==========================================

USE StormwaterGIS;
GO

IF OBJECT_ID('dbo.Inspections_Test', 'U') IS NULL
BEGIN

    CREATE TABLE dbo.Inspections_Test (

        InspectionID INT IDENTITY(1,1)
            PRIMARY KEY,

        PipeID INT NOT NULL,

        InspectionDate DATE NOT NULL,

        ConditionRating INT NOT NULL,

        InspectorName VARCHAR(100),

        Comments VARCHAR(500),

        CreatedDate DATETIME2
            DEFAULT SYSUTCDATETIME(),

        CONSTRAINT FK_Inspection_Pipe
            FOREIGN KEY (PipeID)
            REFERENCES dbo.StormwaterPipes_Test(PipeID),

        CONSTRAINT CK_ConditionRating
            CHECK (ConditionRating BETWEEN 1 AND 5)

    );

END;
GO
