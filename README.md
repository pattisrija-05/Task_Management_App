# MERN Task Management Web App

A modern full-stack Task Management app built with:

- MongoDB + Mongoose
- Express.js + Node.js
- React.js (Vite) + Tailwind CSS
- JWT Authentication
- Socket.io real-time updates

## Features

- User Register / Login with JWT
- Protected frontend routes
- Password hashing with bcrypt
- Full CRUD for tasks
- Task fields: title, description, priority, due date, status
- Dashboard with search and filters
- Responsive UI (mobile + desktop)
- Dark mode toggle
- Toast notifications
- Real-time task sync using Socket.io
- MVC backend structure

## Folder Structure

```text
task_management_app/
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── src/
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   ├── authController.js
│       │   └── taskController.js
│       ├── middleware/
│       │   └── authMiddleware.js
│       ├── models/
│       │   ├── Task.js
│       │   └── User.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   └── taskRoutes.js
│       └── socket.js
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── api/
│       │   └── axios.js
│       ├── components/
│       │   ├── ProtectedRoute.jsx
│       │   ├── TaskForm.jsx
│       │   └── TaskList.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
└── README.md
```

## Environment Variables

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and update values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management_db
JWT_SECRET=your_super_secret_key_here
```

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## Installation

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Run the App

Open two terminals:

### Terminal 1: Backend

```bash
cd backend
npm run dev
```

### Terminal 2: Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on Vite default URL (usually `http://localhost:5173`).

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Tasks (Protected)

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Notes for Beginners

- JWT token is stored in `localStorage`.
- Axios interceptor automatically sends token in `Authorization` header.
- Socket.io authenticates with the same token and joins a user room.
- Whenever tasks are created/updated/deleted, all logged-in sessions of that user get live updates.
