# noted-app

A simple full-stack notes application with:
- **Frontend:** HTML/CSS/JavaScript
- **Backend:** Node.js + Express
- **Database:** PostgreSQL

## Features
- Create notes
- List notes (latest first)
- Delete notes

## Project structure
- `frontend/` – static client UI
- `backend/` – API service and DB connection

## Prerequisites
- Node.js 18+
- PostgreSQL 14+

## Backend setup
```bash
cd backend
cp .env.example .env
npm install
npm start
```

Backend runs on `http://localhost:3000` by default.

## Database setup
Create the table using:
```sql
CREATE TABLE IF NOT EXISTS notes (
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

You can also use the ready file in `backend/db/schema.sql`.

## Frontend setup
Open `frontend/index.html` in your browser.

If your backend runs elsewhere, update `API_BASE_URL` in `frontend/script.js`.

## Environment variables
`backend/.env`
```env
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/noted_app
```

## API endpoints
- `GET /notes` – list notes
- `POST /notes` – create note (`{ "content": "..." }`)
- `DELETE /notes/:id` – delete note by id

## License
MIT
