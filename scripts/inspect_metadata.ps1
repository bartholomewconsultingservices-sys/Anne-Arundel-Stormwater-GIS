
# ==========================================
# Bartholomew Consulting Services
# Stormwater GIS Application
# Automated REST API Metadata Extraction
# ==========================================

$baseUrl = "https://gis.aacounty.org/arcgis/rest/services/OpenData"

$environmentUrl = "$baseUrl/Environment_OpenData/FeatureServer"

$stormwaterUrl = "$baseUrl/Utility_Stormwater_OpenData/MapServer"

# Define source datasets

$layers = @(
    @{
        Name = "StormwaterPipes"
        Url = "$stormwaterUrl/5"
    },
    @{
        Name = "Streams"
        Url = "$environmentUrl/9"
    },
    @{
        Name = "OpenWater"
        Url = "$environmentUrl/8"
    },
    @{
        Name = "Watersheds"
        Url = "$environmentUrl/10"
    },
    @{
        Name = "Subwatersheds"
        Url = "$environmentUrl/43"
    },
    @{
        Name = "RestorationBMPPoints"
        Url = "$environmentUrl/35"
    },
    @{
        Name = "RestorationBMPPolygons"
        Url = "$environmentUrl/36"
    }
)

# Define output directory

$outputPath = Join-Path $PSScriptRoot "../docs/metadata"

New-Item `
    -ItemType Directory `
    -Path $outputPath `
    -Force | Out-Null

$successCount = 0
$failureCount = 0

# Process each source dataset

foreach ($layer in $layers) {

    Write-Host ""
    Write-Host "=========================================="
    Write-Host "Inspecting $($layer.Name)" `
        -ForegroundColor Cyan

    try {

        # Retrieve metadata from the REST API

        $response = Invoke-WebRequest `
            -Uri "$($layer.Url)?f=pjson" `
            -UseBasicParsing `
            -TimeoutSec 60 `
            -ErrorAction Stop

        $metadata = $response.Content | ConvertFrom-Json

        if ($metadata.error) {
            throw $metadata.error.message
        }

        if (-not $metadata.fields) {
            throw "No field definitions returned"
        }

        # Display dataset properties

        Write-Host "Geometry: $($metadata.geometryType)"
        Write-Host "SRID: $($metadata.extent.spatialReference.wkid)"
        Write-Host "Field Count: $($metadata.fields.Count)"
        Write-Host "Record Limit: $($metadata.maxRecordCount)"

        Write-Host ""
        Write-Host "Field Definitions"

        $metadata.fields |
            Select-Object name, alias, type, length |
            Format-Table -AutoSize

        # Preserve original source JSON

        $filePath = Join-Path `
            $outputPath `
            "$($layer.Name).json"

        $response.Content |
            Set-Content -Path $filePath -Encoding utf8

        $successCount++

        Write-Host "SUCCESS: Metadata saved" `
            -ForegroundColor Green

    }
    catch {

        $failureCount++

        Write-Host "ERROR: $($_.Exception.Message)" `
            -ForegroundColor Red

    }

}

# Display extraction summary

Write-Host ""
Write-Host "=========================================="
Write-Host "METADATA EXTRACTION SUMMARY"
Write-Host "=========================================="

Write-Host "Total Sources: $($layers.Count)"
Write-Host "Successful: $successCount" -ForegroundColor Green
Write-Host "Failed: $failureCount" -ForegroundColor Yellow

Write-Host "Output Directory: $outputPath"

if ($failureCount -gt 0) {
    exit 1
}
