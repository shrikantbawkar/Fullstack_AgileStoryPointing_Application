# React frontend

The `ui/` directory contains the browser application for the Agile Story Pointing Application. It supports administrator workflows for games and stories and a shared pointing-room interface for administrators and participants.

## Technology stack

- React 17 and React DOM
- React Router 5 for navigation
- Redux 4 and React Redux for application state
- Redux Saga for asynchronous state effects
- Axios for API requests
- PrimeReact, PrimeFlex, and PrimeIcons for UI components and styling
- Formik and shared validation utilities for forms
- Create React App / `react-scripts` 4
- npm, ESLint, and Sass-related build dependencies

Dependency versions are recorded in `package.json` and `package-lock.json`.

## Source layout

```text
src/
  shared/
    components/       Login, registration, routes, notifications, and shared UI
    services/          API client and API service setup
    utils/             Shared validation
  state-management/
    middleware/        API service attachment and error handling
    module/             Redux actions, reducers, selectors, and sagas
  views/
    dashboard/         Administrator game dashboard
    CreateGame/        Game creation
    gameDetail/        Game/story dashboard
    CreateStory/       Story creation
    doPointing/        Participant voting room
```

The Redux modules separate state and asynchronous operations for games, stories, pointing transactions, security, configuration, and notifications. View containers connect screen components to that state.

## Main screens and behavior

- **Registration and login:** Registered user sign-in and participant access.
- **Dashboard:** Administrator's games with search, pagination, CSV export, and game creation.
- **Game detail:** Stories for a selected game, with search, pagination, export, and story creation.
- **Create game / create story:** Forms for adding planning data.
- **Pointing room:** Vote on the selected story, view participant status, reveal/hide cards, refresh votes, and set the agreed estimate.

The available scale values are supplied by the backend lookup API. The supported scale codes are Fibonacci, Modified Fibonacci, T-shirts, and Power Two.

## Local development

Install dependencies and start the development server from this directory:

```powershell
npm ci
npm start
```

The app normally runs at `http://localhost:3000`. The local API service is set in `src/shared/constants/LocalMode.js` to call the backend at `http://localhost:8080/agile-svcs/`. Start the Java service and configure Oracle before using features that require API data. CORS in the backend currently allows the local frontend origin.

## Available scripts

Run from `ui/`:

| Command | Purpose |
| --- | --- |
| `npm start` | Start the development server |
| `npm run dev-build` | Build the frontend |
| `npm run prod-build` | Build without source maps (script uses Windows command syntax) |
| `npm run lint` | Run ESLint against `src/**/*.js` |
| `npm test` | Run the configured test command |

The test script invokes `craco test`; `@craco/craco` is not listed in the provided direct dependencies, so the script may require repository setup changes before it can run.

## API integration

The shared service factory constructs an API client rooted at `/agile-svcs/` on the local backend. Redux Saga modules use this API service for authentication, games, stories, pointing votes, and lookup values. The Java service's API context and route groups are documented in [`../java/README.md`](../java/README.md).

## Security considerations

The UI has protected-route and security-related state helpers, but client-side checks are not server-side authorization. The backend currently has no active Spring Security configuration; protect the API before exposing it to untrusted users.
