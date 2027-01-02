# PrepPilot

PrepPilot is an interview preparation platform built with React, Vite, Express, MongoDB, and Clerk. The current application provides a Clerk-powered sign-in experience and a health-check API.

## Tech stack

- **Frontend:** React 19, Vite, Clerk React SDK
- **Backend:** Node.js, Express 5
- **Database:** MongoDB with Mongoose
- **Authentication:** Clerk

## Prerequisites

- Node.js 20.19 or newer
- npm
- A MongoDB database
- A Clerk application with a publishable key

## Environment variables

Create `backend/.env`:

```env
DB_URL=mongodb_connection_string
PORT=3000
NODE_ENV=development
```

Create `frontend/.env`:

```env
VITE_CLERK_PUBLISHABLE_KEY=clerk_publishable_key
```

Do not commit these `.env` files or their credentials.

## Installation

Install the frontend and backend dependencies:

```powershell
npm ci --prefix backend
npm ci --prefix frontend --include=dev
```

## Development

Start the backend:

```powershell
npm run dev --prefix backend
```

In a separate terminal, start the frontend:

```powershell
npm run dev --prefix frontend
```

Vite will print the local frontend URL, usually `http://localhost:5173`. The backend listens on `http://localhost:3000` by default.

Development API routes include:

- `GET /health` - returns the API health status
- `GET /` - returns a basic API success response

## Production build

Build the frontend and start the Express server:

```powershell
npm run build
npm start
```

Set `NODE_ENV=production` in `backend/.env`. In production, Express serves the built frontend from `frontend/dist` and the application is available on the backend port.

## Available scripts

### Root

- `npm run build` - installs backend and frontend dependencies, then builds the frontend
- `npm start` - starts the backend server

### Backend

- `npm run dev --prefix backend` - starts the API with Node watch mode
- `npm start --prefix backend` - starts the API

### Frontend

- `npm run dev --prefix frontend` - starts the Vite development server
- `npm run build --prefix frontend` - creates a production build
- `npm run lint --prefix frontend` - runs ESLint
- `npm run preview --prefix frontend` - previews the production build locally

## Project structure

```text
backend/
  src/
    config/       # Environment and MongoDB configuration
    controllers/  # Express route handlers
    routes/       # API route definitions
    server.js     # Express entry point
frontend/
  src/
    App.jsx       # Main React component
    main.jsx      # React/Clerk entry point
    index.css     # Global styles
```
