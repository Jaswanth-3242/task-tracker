# Task Tracker

A small full-stack CRUD app built with **FastAPI + PostgreSQL** (backend) and **React + Tailwind CSS** (frontend).

## Stack
- **Backend**: FastAPI, SQLAlchemy, PostgreSQL, Pydantic
- **Frontend**: React (Vite), Tailwind CSS

## Project structure
```
task-tracker/
  backend/
    main.py          # FastAPI app + routes
    models.py        # SQLAlchemy ORM model
    schemas.py        # Pydantic request/response schemas
    database.py       # DB session setup
    requirements.txt
    .env.example
  frontend/
    src/
      App.jsx
      api.js
      components/
        TaskForm.jsx
        TaskList.jsx
        TaskItem.jsx
    package.json
    tailwind.config.js
```

## Backend setup

1. Create a PostgreSQL database:
   ```sql
   CREATE DATABASE task_tracker;
   ```

2. Install dependencies:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate   # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. Copy `.env.example` to `.env` and update the `DATABASE_URL` with your PostgreSQL username/password:
   ```bash
   cp .env.example .env
   ```

4. Run the server:
   ```bash
   uvicorn main:app --reload
   ```

5. API docs available at `http://localhost:8000/docs` (Swagger UI) — tables are created automatically on first run.

## Frontend setup

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Run the dev server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint         | Description        |
|--------|------------------|---------------------|
| GET    | `/tasks`         | List all tasks      |
| GET    | `/tasks/{id}`    | Get one task        |
| POST   | `/tasks`         | Create a task       |
| PUT    | `/tasks/{id}`    | Update a task       |
| DELETE | `/tasks/{id}`    | Delete a task       |

## Notes on design choices (useful for interview talking points)

- **Why PostgreSQL**: Tasks have a fixed, well-defined schema (title, description, status) — a relational DB fits naturally here, and it gives us data integrity and easy querying/filtering by status.
- **Why FastAPI**: Automatic request validation via Pydantic, auto-generated docs, async support if the app grows to include I/O-heavy operations (e.g., notifications, external integrations).
- **Why the `Depends(get_db)` pattern**: keeps DB session lifecycle (open/close) consistent and reusable across every route.
- **Scaling ideas**: add pagination on `GET /tasks`, add an index on `status` for faster filtering, add a `users` table with a foreign key on `tasks` for multi-user support, add caching (Redis) for frequently-read task lists.
