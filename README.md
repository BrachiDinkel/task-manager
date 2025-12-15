# Full Stack Todo Application

A full-stack Todo application built as part of a technical assignment.  
The app includes authentication, task management, due dates, and weather integration.

---

## Features

### Authentication
- User login & logout
- JWT-based authentication
- Protected API routes

### Todo Management
- Create, edit, and delete tasks
- Mark tasks as completed
- Search tasks by title or note
- Optional task tags (Low / Medium / High / etc.)
- Due date support:
  - Single date selection
  - “Today” shortcut

### Weather Integration
- Automatically detects a city name from the task title
- Fetches current weather data from an external API
- Displays temperature next to the task
- Handles gracefully:
  - No city found
  - Invalid city
  - API errors

### Task Search & Tags
- Search tasks based on title and notes
- Tags for tasks with options such as "Low", "Medium", "High", and more

---

## Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM

### Database
- PostgreSQL (or SQLite for local development)

### External API
- WeatherAPI.com

---

## Project Structure

```text
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── services
│   │   ├── routes
│   │   ├── middleware
│   │   └── lib
│   └── prisma
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── types
│   │   └── lib
│
└── README.md


##  How to Run the App

### 1 Clone the repository

bash
git clone "https://github.com/BrachiDinkel/task-manager.git"
cd task-manager
```


### 2 Backend Setup

```bash
cd backend
npm install
```

>  **Environment variables**  
> The required `.env` file for the backend is **not included in the repository**  
> and should be provided separately.

Run database migrations:

```bash
npx prisma migrate dev
```

Start the backend server:

```bash
npm run dev
```

The backend will run on:
```
http://localhost:4000
```

---

### 3 Frontend Setup

```bash
cd frontend
npm install
```

>  **Environment variables**  
> The frontend `.env` file is also provided separately and is not committed to the repository.

Start the frontend application:

```bash
npm run dev
```

The frontend will run on:
```
http://localhost:3000
```

---

##  Notes

- Each user can only access their own tasks
- Weather lookup is performed based on the task title
- If no valid city is detected, weather data is simply not displayed
- Date handling uses ISO format (`YYYY-MM-DD`)
- Errors are handled consistently on the backend

---

##  Author

Developed as part of a Full Stack Developer technical assignment.
