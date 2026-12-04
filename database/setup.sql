
-- Stormwater Infrastructure & Watershed Management System
-- Bartholomew Consulting Services (BCS)
-- Database Environment Setup
-- December 2026

-- Create database if it does not already exist
IF DB_ID('StormwaterGIS') IS NULL
BEGIN
    CREATE DATABASE StormwaterGIS;
END;
GO

USE StormwaterGIS;
GO

-- Verify database connection
SELECT DB_NAME() AS CurrentDatabase;

-- Verify SQL Server configuration
SELECT
    SERVERPROPERTY('ServerName') AS ServerName,
    SERVERPROPERTY('Edition') AS Edition,
    SERVERPROPERTY('ProductVersion') AS Version;
