# Java backend

The `java/` directory contains the Spring Boot REST API for the Agile Story Pointing Application. It owns application operations for users, games, stories, participants, lookup values, and votes, and persists data to Oracle through JPA.

## Technology stack

- Java source compatibility 8
- Spring Boot 2.2.6
- Spring Web MVC / REST controllers
- Spring Data JPA and Hibernate
- Oracle JDBC driver (`ojdbc8` 19.3)
- Gradle Wrapper 6.7.1
- WAR packaging for servlet-container deployment
- ModelMapper and Lombok
- Embedded Tomcat/Jasper and JSTL dependencies

## Source layout

```text
src/main/java/com/storyPointing/StoryPointing/
  config/       CORS and MVC configuration
  controller/   REST endpoint classes
  dto/          Request and response objects
  entity/       JPA entities
  mapper/       DTO/entity mapping
  repository/   Spring Data repositories
  service/      Application/business operations
  utils/        Enums and shared mapping utilities
src/main/resources/
  application.properties
  static/       Bundled web assets
  webapp/       JSP and servlet-container resources
src/test/java/  Backend tests
```

The application entry point is `StoryPointingApplication`. Controllers call services; services use repositories and JPA entities to access the database.

## API

The configured servlet context is `/agile-svcs`. The main controller groups are:

| Base path | Capabilities |
| --- | --- |
| `/auth` | Registration, login, participant login, participant deactivation, and user activation |
| `/game` | Create/update games and fetch one or more games |
| `/story` | Create, bulk-create, update, and fetch stories |
| `/transaction` | Add/reset votes and fetch participants or participant details |
| `/lookup` | Fetch available pointing values |

For exact HTTP methods and payload DTOs, refer to the controller classes in `src/main/java/com/storyPointing/StoryPointing/controller/`.

## Configuration

The backend's datasource is Oracle. Set connection properties through environment variables before launching:

```powershell
$env:SPRING_DATASOURCE_URL = "jdbc:oracle:thin:@//localhost:1521/<service-name>"
$env:SPRING_DATASOURCE_USERNAME = "<schema-user>"
$env:SPRING_DATASOURCE_PASSWORD = "<secret>"
```

Spring's environment-based configuration overrides the corresponding `spring.datasource.*` properties. The current `src/main/resources/application.properties` contains hard-coded database credentials; these values are intentionally not repeated here. Remove committed credentials, rotate them if valid, and use secure configuration for local development and deployment.

The servlet context path is `/agile-svcs`. CORS is currently configured for the local frontend origin `http://localhost:3000`; update it for a deployment rather than allowing unintended origins.

## Run locally

First prepare the Oracle schema as described in [`../db/README.md`](../db/README.md). From this directory, start the Spring Boot app:

```powershell
.\gradlew.bat bootRun
```

Build and run the test suite:

```powershell
.\gradlew.bat build
```

Create a WAR for deployment:

```powershell
.\gradlew.bat bootWar
```

By default, Spring Boot serves on port `8080`, which matches the frontend's local API URL.

## Authorization note

The repository describes administrator-only dashboard and management pages, but `config/WebSecurityConfiguration.java` has its security rules commented out, and Spring Security is not listed as a backend dependency. Frontend route protection alone does not secure API operations. Implement and test server-side authorization before deploying with real users or data.
