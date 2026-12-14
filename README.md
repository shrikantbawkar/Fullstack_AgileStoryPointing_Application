# Agile Story Pointing Application

The Agile Story Pointing Application helps distributed Agile teams estimate backlog stories together. A game represents a pointing session or sprint-planning context; an administrator creates the game and stories, participants vote using a selected estimation scale, and the agreed story points can be exported for sprint planning and Jira workflows.

## Business case

Teams need a consistent way to estimate work, reach consensus, and understand whether planned stories fit their sprint velocity. This application provides a shared online pointing room, supports several estimation scales, makes it visible when participants have not voted, and records the final estimate against each story.

## Main capabilities

- Register and sign in with an email address; participants may join a game using its pointing link and email.
- Create games with a name, description, velocity, and pointing scale.
- Create, view, and manage stories for a game.
- Vote on the selected story using Fibonacci, Modified Fibonacci, T-shirt, or Power-of-Two values.
- Let the game administrator monitor participation, reveal or hide votes, and set the agreed story point.
- View game and story lists, search and paginate records, and export game or story data as CSV.
- Mark a participant as a spectator during registration.

The use cases describe administrator-only access to game and story management pages. Actual authorization must also be enforced by the backend; see the security notes below.

## Technology stack

| Area | Technologies found in the repository |
| --- | --- |
| Frontend | React 17, React Router 5, Redux 4, Redux Saga, Axios, PrimeReact, PrimeFlex |
| Frontend build and tests | Create React App (`react-scripts` 4), npm |
| Backend | Java (source compatibility 8), Spring Boot 2.2.6, Spring Web MVC, Spring Data JPA, Hibernate through Spring Data |
| Backend build | Gradle Wrapper 6.7.1, Gradle WAR packaging |
| Persistence | Oracle Database, Oracle JDBC driver (`ojdbc8` 19.3), Oracle SQL scripts |
| Other backend libraries | ModelMapper, Lombok, embedded Tomcat/Jasper, JSTL |

This repository contains the React UI in `ui/`, the Spring Boot application in `java/`, and Oracle database scripts in `db/`.

## Application structure

```text
db/
  ddl/                 Oracle table definitions and schema changes
  dml/                 Lookup values and other initial data
  grants/              Database-user grants
  sequence/            Oracle sequence definitions
java/
  src/main/java/       Spring Boot controllers, services, repositories, entities, and DTOs
  src/main/resources/  Spring configuration and bundled web resources
  gradlew[.bat]        Gradle Wrapper scripts
ui/
  src/state-management/ Redux actions, reducers, selectors, and sagas
  src/shared/          Shared services, components, and utilities
  src/views/           Dashboard, game/story forms, and pointing views
```

## How the application fits together

1. The React UI runs in the browser and maintains application state with Redux and Redux Saga.
2. Its API service sends HTTP requests to the Java application. The configured local API base is `http://localhost:8080/agile-svcs/`.
3. Spring MVC controllers delegate work to services, which use repositories and JPA entities to access Oracle.
4. Oracle stores users, games, stories, participants, pointing-scale lookup values, and participant votes.

The backend API context path is `/agile-svcs`. Main controller groups include `/auth`, `/game`, `/story`, `/transaction`, and `/lookup`.

## Local development

### Prerequisites

- Node.js and npm compatible with the React 17 / Create React App 4 toolchain.
- A JDK compatible with Java 8 source code and Gradle 6.7.1.
- An Oracle Database instance and a schema in which the project tables, sequences, and lookup values can be created.

### Database

Review the Oracle scripts in [`db/README.md`](db/README.md) before applying them. The SQL files include alternate and incremental definitions; they are not an automatically ordered migration set.

Configure the backend to use your local Oracle connection and schema. Spring Boot accepts `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD` environment variables. For example, in PowerShell, set these to the values for your own Oracle instance before starting the backend:

```powershell
$env:SPRING_DATASOURCE_URL = "jdbc:oracle:thin:@//localhost:1521/<service-name>"
$env:SPRING_DATASOURCE_USERNAME = "<schema-user>"
$env:SPRING_DATASOURCE_PASSWORD = "<secret>"
```

Do not commit credentials. The current backend configuration file contains hard-coded database credentials; remove them from the tracked configuration, rotate them if they are real, and provide credentials through a secure local or deployment configuration.

### Start the backend

From the `java` directory, start the Spring Boot application:

```powershell
.\gradlew.bat bootRun
```

The application uses Spring Boot's default HTTP port unless configured otherwise. The frontend is configured to call the backend at port `8080` and context path `/agile-svcs`.

To build the deployable WAR:

```powershell
.\gradlew.bat bootWar
```

### Start the frontend

In another terminal:

```powershell
cd ui
npm ci
npm start
```

The React development server normally starts at `http://localhost:3000`. CORS in the backend is configured for that local origin. The frontend's API URL is set in `ui/src/shared/constants/LocalMode.js`.

### Useful frontend scripts

Run these from `ui/`:

```text
npm run lint        ESLint checks for JavaScript source
npm run dev-build   Create a development build
npm run test        Run the configured test script
```

The configured test script invokes `craco test`; check the available dependencies if that command is not installed in the current checkout.

## User flows

### Administrator

1. Register or sign in.
2. Create a game, selecting its pointing scale and planned velocity.
3. Add stories from the game dashboard or pointing screen.
4. Share the game's pointing link with team members.
5. Select a story and monitor votes. Participants who have not voted are identified in the room.
6. Reveal votes, discuss differences, and set the agreed point.
7. Review the story dashboard and export stories or games for planning.

### Participant

1. Open the shared pointing link and join with an email address.
2. Select a value from the game's estimation scale for the current story.
3. Wait for the administrator to reveal and finalize the team estimate.

Spectators can join without contributing a story-point vote.

## Data model overview

- **Users** represent registered accounts and game owners.
- **Games** hold game metadata, owner, velocity, pointing scale, and pointing-room state.
- **Stories** belong to a game and hold their description and final point.
- **Participants** represent people who join a game, including spectator status.
- **Story point transactions** record a participant's vote for a story.
- **Pointing lookup** holds the values and ordering for each estimation scale.

## API overview

The controller routes are rooted at `/agile-svcs`:

| Route group | Examples of operations |
| --- | --- |
| `/auth` | Register, log in, join as participant, activate user, and deactivate participant |
| `/game` | Create, update, and fetch games |
| `/story` | Create, bulk-create, update, and fetch stories |
| `/transaction` | Add or reset votes and fetch game participants |
| `/lookup` | Fetch pointing values |

See the corresponding controllers in `java/src/main/java/com/storyPointing/StoryPointing/controller/` for request and response details.

## Security and deployment considerations

- The backend's `WebSecurityConfiguration` currently has its security configuration commented out, and the Gradle dependencies do not include Spring Security. UI route protection is not a substitute for server-side authorization. Add and verify backend authorization before exposing the service beyond a trusted development environment.
- Keep database credentials and other secrets outside source control. Rotate credentials that have been committed if they are valid.
- The frontend and backend CORS configuration currently targets `http://localhost:3000`; configure allowed origins deliberately for other environments.
- The SQL grant script requests broad privileges. Review and apply the least privileges needed for the target schema rather than applying it blindly.

## Documentation by component

- [Database scripts and schema](db/README.md)
- [Java backend](java/README.md)
- [React frontend](ui/README.md)

## Supported browsers in the original use case

Google Chrome, Microsoft Edge, and Mozilla Firefox are listed as supported browsers in the supplied case study. Verify browser compatibility against the current deployed build.
