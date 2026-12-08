# Project Management

A project and client management application with a React frontend and a GraphQL API backed by PostgreSQL.

## Features

- View projects and their statuses.
- Add, edit, and delete projects.
- View, add, and delete clients.
- Associate each project with a client.
- Query and mutate data through GraphQL.

## Technology

- **Frontend:** React, Vite, Apollo Client, React Router, Bootstrap
- **Backend:** Node.js, Express, `express-graphql`
- **Database:** PostgreSQL (`pg`)

## Requirements

- Node.js and npm
- A running PostgreSQL database

## Configuration

Create a `.env` file in the repository root with your PostgreSQL connection string:

```env
DATABASE_URL=postgresql://<USER>:<PASSWORD>@<HOST>:5432/<DATABASE>
PORT=5000
NODE_ENV=development
```

Replace the placeholders with your database details. URL-encode special characters in the username or password. Do not commit credentials.

`PORT` is optional and defaults to `5000`. `NODE_ENV=development` enables GraphiQL on the GraphQL endpoint.

## Database setup

The server expects `clients` and `projects` tables to exist. Create them in the database referenced by `DATABASE_URL`:

```sql
CREATE TABLE clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL
);

CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'Not Started',
  client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE
);
```

Deleting a client cascades to its projects.

## Install

From the repository root:

```sh
npm install
npm install --prefix client
```

## Run locally

Start the backend from the repository root:

```sh
npm run dev
```

In a second terminal, start the frontend:

```sh
cd client
npm run dev
```

Vite prints the frontend URL when it starts (normally `http://localhost:5173`). The GraphQL endpoint is `http://localhost:5000/graphql`.

## Useful commands

Run these from the repository root unless noted otherwise:

| Command | Description |
| --- | --- |
| `npm start` | Start the backend with Node.js |
| `npm run dev` | Start the backend with nodemon |
| `npm --prefix client run build` | Build the frontend for production |
| `npm --prefix client run lint` | Lint the frontend |
| `npm --prefix client run preview` | Preview the production frontend build |

## GraphQL operations

Queries: `projects`, `project(id)`, `clients`, and `client(id)`.

Mutations: `addProject`, `updateProject`, `deleteProject`, `addClient`, and `deleteClient`.

Project statuses are `new` (Not Started), `progress` (In Progress), and `completed` (Completed).
