# Backend Architecture

## Overview

The backend is an ASP.NET Core Web API written in C#. It uses controllers for HTTP endpoints, the built-in dependency injection container, Entity Framework Core with the SQL Server provider, CORS, and Swagger/OpenAPI documentation.

The project currently contains the core booking entities and infrastructure. The initial Entity Framework Core migration has been applied to the local development database. Repository implementations and application services will be added in later steps.

## Folder structure

```text
backend/
+-- Controllers/    # HTTP API controllers
+-- Data/           # Entity Framework Core database context and data configuration
+-- Models/         # Business entities and enums
+-- DTOs/           # Future request and response data-transfer objects
+-- Repositories/   # Data-access interfaces and EF Core implementations
+-- Services/       # Service interfaces and application logic
+-- Exceptions/     # Future application-specific exception types
+-- Properties/     # Local launch profiles
+-- Program.cs      # Application startup and dependency registration
+-- appsettings.json
+-- OptimoAnalytics.Api.csproj
```

Empty architectural folders contain `.gitkeep` files so source control can retain the intended structure.

## Application configuration

`Program.cs` configures:

- Controller discovery and controller endpoint mapping.
- Swagger generation and the Swagger UI in the Development environment.
- A CORS policy for the future frontend. The current development policy allows any origin, header, and method; it should be restricted before production use.
- `AppDbContext` in the dependency injection container with the Entity Framework Core SQL Server provider.
- A development-only data seeder resolved through dependency injection.
- Console and debugger logging, avoiding a dependency on operating-system event-log permissions.
- HTTPS redirection and authorization middleware.

`AppDbContext` contains entity sets and relationship configuration for the booking hierarchy. Registering it prepares the dependency injection and EF Core infrastructure without creating a database or connecting during application startup.

## Request flow

Business requests follow this dependency direction:

```text
Controller -> Service interface -> Repository interface -> AppDbContext -> SQL Server
```

- Controllers handle HTTP routing, query parameters, and HTTP responses.
- Services form the application boundary where validation and business rules can be added.
- Repositories contain Entity Framework Core queries and are the only business layer that accesses `AppDbContext`.
- Read queries use `AsNoTracking` because the returned entities are not being changed.

Controllers return DTOs rather than EF Core entities. The discovery endpoints follow nested resource routes such as `/api/venues/{venueId}/facilities`, `/api/facilities/{facilityId}/events`, and `/api/events/{eventId}/packages`. Booking creation and simulated payment are handled through `/api/bookings`.

`GlobalExceptionHandler` converts expected service exceptions into consistent Problem Details responses: validation failures use HTTP 400, missing resources use HTTP 404, and invalid state transitions such as paying an already-paid booking use HTTP 409.

## Dependency injection lifetimes

`AppDbContext`, repositories, services, and `DevelopmentDataSeeder` are registered as scoped dependencies. ASP.NET Core creates one scope per HTTP request, so a service and its repository share the same request-scoped database context. Controllers request service interfaces through their constructors; they do not instantiate concrete services or access repositories directly.

## Database configuration

The shared `appsettings.json` deliberately retains this placeholder:

```json
"DefaultConnection": "CONNECTION_STRING_REQUIRED"
```

`appsettings.Development.json` overrides that placeholder locally and connects to the `OptimoAnalyticsDemo` database on the configured SQL Server Express instance. It uses Windows integrated authentication and does not contain a username or password.

The project includes the `InitialCreate` migration and a repository-local `dotnet-ef` tool manifest. From the `backend` directory, future migrations can be applied in the Development environment with:

```powershell
dotnet tool restore
dotnet ef database update -- --environment Development
```

## Development seed data

When the application starts in the Development environment, `DevelopmentDataSeeder` checks for the sample venues before inserting data. If either sample venue already exists, seeding is skipped, preventing duplicate demo records during normal restarts. The seeder is not executed in Production.

## Health endpoint

The initial endpoint is:

```http
GET /api/health
```

It returns HTTP 200 with:

```json
{
  "status": "OK"
}
```

This endpoint does not query SQL Server, so it can be used before a real connection string is configured.
