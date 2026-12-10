

# Anne Arundel County — Stormwater Infrastructure & Watershed Management System

### Bartholomew Consulting Services (BCS)

## Project Overview

The Stormwater Infrastructure Management System (SIMS) is an independent geospatial software development and data engineering project designed to demonstrate modern enterprise GIS capabilities through the visualization, management, integration, and analysis of stormwater infrastructure data within Anne Arundel County, Maryland.

The project leverages publicly available geospatial datasets, enterprise database technologies, web application development frameworks, and automated data processing workflows to simulate a municipal infrastructure management solution.

I am looking into purchasing property in Anne Arundel county..... add more here, discussing the personal relevance of this projects origins.  

## Project Objectives

- Develop an interactive GIS web application.
- Visualize publicly available stormwater infrastructure data.
- Design and implement a relational spatial database.
- Develop automated geospatial ETL pipelines.
- Integrate GIS web services and REST APIs.
- Implement spatial data validation and QA/QC workflows.
- Develop infrastructure reporting and analytics capabilities.
- Explore enterprise GIS administration and cloud deployment.
- Demonstrate scalable geospatial data engineering practices.
- 

- This application was built to answer five fundamental questions.

- 
01. Where does stormwater originate?
Analyze rainfall, impervious surfaces, land cover and development density.


02. How does stormwater travel?
Analyze stormwater pipes, drainage inlets, elevation and natural streams.


03. Where is stormwater stored and treated?
Identify detention ponds, retention ponds, wetlands and other management facilities.


04. Where does stormwater discharge?
Identify outfalls, receiving streams, rivers and downstream watersheds.


05. What is the potential environmental impact?
Analyze runoff volumes, flood exposure, water quality and infrastructure capacity.

## Technology Stack

### Front-End Development

- ReactJS
- TypeScript
- JavaScript
- HTML5 and CSS
- Vite
- ArcGIS Maps SDK for JavaScript 4.x

### GIS and Geospatial Technologies

- ArcGIS REST API
- ArcGIS Pro
- ArcGIS Online
- ArcGIS Enterprise (Planned)
- ArcSDE Enterprise Geodatabases (Planned)
- ArcPy
- ModelBuilder
- GeoJSON
- Spatial Analysis and Geoprocessing

### Database Management

- Microsoft SQL Server
- SQL Server Management Studio (SSMS)
- Spatial SQL
- Relational Database Design
- Spatial Indexing
- Database Views and Relationships

### Data Engineering

- Python
- Extract, Transform, Load (ETL)
- REST API Data Integration
- JSON and GeoJSON Processing
- Data Validation and Quality Assurance
- Automated Data Processing
- Error Handling and Logging

### Cloud Infrastructure (Planned)

- Amazon Web Services (AWS)
- Amazon EC2
- Amazon S3
- Amazon RDS
- Amazon VPC
- AWS IAM
- Cloud Security and Monitoring

### Reporting and Analytics (Planned)

- Microsoft Power BI
- ArcGIS Dashboards
- SQL Reporting Views
- Infrastructure Performance Metrics

## SQL Server Performance Testing

Date: December 10, 2026

### Test Environment

- SQL Server 2025 Standard Developer Edition
- Native SQL Server spatial geometry
- 5 simulated stormwater pipes
- 2 simulated watershed polygons
- 9 simulated infrastructure inspections
- GEOMETRY_AUTO_GRID spatial indexing

### Benchmark Results

| Metric | Before Indexing | After Indexing |
|---|---:|---:|
| Logical Reads | 4 | 4 |
| Execution Time | 68 ms | 2 ms |
| Observed Time Reduction | N/A | 97.06% |
| Observed Speedup | N/A | 34x |

### Findings

The initial performance test demonstrated a significant
reduction in observed execution time, while logical
reads remained unchanged.

Due to the small sample dataset, query caching,
compilation overhead and execution plan selection
may influence these results.

Additional benchmarking will be performed after
importing actual Anne Arundel County GIS datasets.

Spatial index utilization must be verified through
SQL Server execution plan analysis.


## System Architecture

Public GIS Data Sources
        |
        v
Python Geospatial ETL Pipeline
        |
        v
Microsoft SQL Server Spatial Database
        |
        v
GIS Web Services / Backend API
        |
        v
React + TypeScript + ArcGIS JavaScript SDK
        |
        v
Infrastructure Visualization and Reporting

## Application Features

- [x ] Interactive GIS web map
- [x ] Stormwater infrastructure visualization
- [x ] Feature identification and attribute pop-ups
- [ ] Infrastructure asset search
- [ ] Layer visibility controls
- [ ] Attribute and spatial filtering
- [ ] SQL Server spatial database integration
- [ ] Automated Python ETL pipeline
- [ ] Spatial data quality validation
- [ ] Infrastructure inspection records
- [ ] Maintenance management workflows
- [ ] Reporting and analytics dashboard
- [ ] AWS cloud deployment

## Development Roadmap

### Phase 1: Application Foundation

December 2 - December 14, 2026

- Configure GitHub repository.
- Initialize React and TypeScript application.
- Implement ArcGIS JavaScript SDK.
- Integrate Anne Arundel County public GIS services.
- Establish Microsoft SQL Server database.
- Develop initial Python ETL workflows.

### Phase 2: GIS Development and Automation

December 19, 2026 - January 8, 2027

- ArcGIS Pro integration.
- Geodatabase management.
- Spatial analysis and geoprocessing.
- ModelBuilder automation.
- ArcPy scripting.
- Spatial data validation.

### Phase 3: Geospatial Data Engineering

January 9 - January 31, 2027

- Advanced SQL and spatial queries.
- Database relationships and indexing.
- Automated ETL pipelines.
- Backend API development.
- Database and application integration.
- Infrastructure reporting.

### Phase 4: Cloud Infrastructure and Deployment

February 1 - March 3, 2027

- AWS infrastructure configuration.
- Cloud database architecture.
- Application deployment.
- Security and access management.
- System monitoring.
- Final project documentation.

## Project Structure

    anne-arundel-stormwater-gis/
    |
    |-- src/
    |   |-- components/
    |   |-- services/
    |   |-- types/
    |   |-- App.tsx
    |   |-- App.css
    |
    |-- database/
    |   |-- schema.sql
    |   |-- queries.sql
    |
    |-- etl/
    |   |-- extract.py
    |   |-- transform.py
    |   |-- load.py
    |
    |-- docs/
    |-- public/
    |-- README.md
    |-- package.json
    |-- .gitignore

The project structure will evolve throughout development.

## Local Development

Clone the repository:

    git clone https://github.com/bartholomewconsultingservices-sys/Anne-Arundel-Stormwater-GIS.git

Navigate to the project directory:

    cd Anne-Arundel-Stormwater-GIS

Install dependencies:

    npm install

Start the development server:

    npm run dev

## Data Sources

- Anne Arundel County Open GIS Data
- Anne Arundel County ArcGIS REST Services
- Esri GIS Resources

## Project Status

Active Development

Project initiated: December 2, 2026

Technologies and features listed in this README represent
both current development and planned implementations.

Enterprise GIS components are subject to appropriate
software licensing and availability.

## Developer

Antoine Bartholomew

Bartholomew Consulting Services (BCS)

- Geospatial Software Development
- GIS and Spatial Data Management
- Geospatial Data Engineering
- Enterprise GIS Solutions
- Cloud Technology

GitHub:
https://github.com/bartholomewconsultingservices-sys

## Disclaimer

This is an independent professional portfolio and technical
development project. It is not an official Anne Arundel County
application and is not affiliated with or endorsed by Anne
Arundel County Government.

Simulated inspection and maintenance records are intended
for demonstration and educational purposes only.

## Copyright

Copyright (c) 2026 Bartholomew Consulting Services.
All rights reserved in original project code.
Third-party software and data remain subject to their
respective licenses and terms.
>>>>>>> origin/main
