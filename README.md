# PassOP — Password Manager (MERN Stack)

A full-stack password manager built with MongoDB, Express, React, and Node.js. Save, view, edit, and delete website credentials securely in one place.

## Features
- Add new password entries (site, username, password)
- View all saved passwords in a clean table
- Show/Hide password toggle
- Copy username/password to clipboard with one click
- Edit and delete existing entries
- Toast notifications for user feedback

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, react-toastify
- **Backend:** Node.js, Express.js
- **Database:** MongoDB

## Project Structure
```
passop/
├── backend/
│   ├── server.js        # Express server + MongoDB routes
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Manager.jsx   # Core CRUD logic
    │   │   └── Footer.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## How to Run Locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env    # update MongoDB URI if needed
npm start
```
Backend runs on `http://localhost:3000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173` (default Vite port).

**Note:** Make sure MongoDB is running locally (or update `MONGODB_URI` in `.env` to point to a MongoDB Atlas cluster) before starting the backend.

## Known Limitations (Demo Project)
- Passwords are stored in plaintext in the database — this is a learning/demo project, **not** production-ready security practice. A real password manager would encrypt passwords at rest.
- No user authentication/login system — all entries are currently global, not per-user.

## Future Improvements
- Add user authentication (JWT-based login)
- Encrypt passwords before storing in MongoDB
- Add password strength indicator and generator
