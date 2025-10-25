# Team Manager Backend Server

Node.js + Express + SQLite backend for the Team Manager application.

## Features

- ✅ RESTful API
- ✅ SQLite database (no external DB needed)
- ✅ User registration and authentication
- ✅ Team management (create, join, leave, delete)
- ✅ Automatic database initialization

## Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

## Running the Server

Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:3001`

## API Endpoints

### Users

- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users` - Get all users

### Teams

- `POST /api/teams` - Create new team
- `GET /api/teams` - Get all teams with members
- `POST /api/teams/:teamId/join` - Join a team
- `POST /api/teams/:teamId/leave` - Leave a team
- `DELETE /api/teams/:teamId` - Delete a team

### Health

- `GET /api/health` - Server health check

## Database

The SQLite database file (`team-manager.db`) will be created automatically in the server directory on first run.

### Tables

- **users** - User accounts
- **teams** - Team information
- **team_members** - Team membership (many-to-many relationship)

## Notes

- The database file is gitignored
- All passwords are stored as plain text (for demo purposes only)
- CORS is enabled for all origins
