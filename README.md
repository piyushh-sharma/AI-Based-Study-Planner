# AI-Based Study Planner

This is the assignment submission for the "AI-Based Study Planner" web application (Project ID: EDUPFSD061).

It is a completely functional, production-ready full-stack application built using **React.js** (Frontend) and **Node.js/Express.js** with **MongoDB** (Backend).

## Prerequisites
To run this application locally in your environment, you must have the following installed:
1. **Node.js** (v16 or higher recommended)
2. **MongoDB** installed and running locally on the default port (`mongodb://127.0.0.1:27017`). If you are using a remote cluster or different port, please update the `MONGO_URI` inside `backend/.env`.

## Quick Start (Recommended)
This project is configured with a root `package.json` that allows you to install and run both the frontend and backend servers concurrently with a single command!

1. **Install dependencies for both frontend and backend:**
   ```bash
   npm run install:all
   ```

2. **Start both development servers concurrently:**
   ```bash
   npm run dev
   ```

3. **Access the application:**
   Open your browser and navigate to [http://localhost:5173](http://localhost:5173). The backend API will be running simultaneously on [http://localhost:5000](http://localhost:5000).

## Manual Start
If you prefer to start them separately:

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Security Features Implemented (OWASP Top 10)
- **Stateless Authentication:** JWT tokens used securely for authorization.
- **Secure Password Storage:** Using `bcryptjs` with 10-rounds salt to hash passwords.
- **Injection Protection:** Mongoose ORM prevents NoSQL injection.
- **Global Security Headers:** Integrated `helmet` in Express.
- **Rate Limiting:** Authentication routes are protected by `express-rate-limit` against brute-force attacks.
- **Proper Error Handling:** Asynchronous error wrapping to never leak 500 stack traces to the client.
