
-- Stormwater Infrastructure & Watershed Management System
-- Bartholomew Consulting Services (BCS)
-- Spatial Database Testing

USE StormwaterGIS;
GO

DECLARE @Location geography;

SET @Location = geography::Point(
    39.02,
    -76.55,
    4326
);

SELECT
    @Location.STAsText() AS SpatialLocation,
    @Location.Lat AS Latitude,
    @Location.Long AS Longitude,
    @Location.STSrid AS SRID;
