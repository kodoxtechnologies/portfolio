# 🚀 KODOX Technologies Portfolio

> **"Have an idea? We make it real."** — Kodox Technologies  
> Where software meets smart innovation.

A full-stack **MERN** portfolio website with 3D scroll animations, movement interactivity, admin dashboard, and customer enquiry management.

---

## 🎨 Features

| Feature                  | Description                                                            |
| ------------------------ | ---------------------------------------------------------------------- |
| 🌌 **3D Hero**           | Interactive Three.js particle field + distortion orb that tracks mouse |
| 📜 **Scroll Animations** | Sections animate in as you scroll down                                 |
| 💅 **Kodox Theme**       | Dark (#0a0a0f) + Cyan + Blue/Purple gradient from the company poster   |
| 🏠 **Home Page**         | Hero, Services, About, Stats, CTA, Footer                              |
| 🗂️ **Projects Page**     | Software & IoT tabs — 6 sample projects pre-loaded                     |
| 📬 **Enquiry Page**      | Name + Phone + Service Type (Web/IoT/Both) + Message                   |
| 🔐 **Admin Login**       | JWT-secured with animated glassmorphic card                            |
| 📊 **Admin Dashboard**   | Stats, enquiries list, detail panel, status management                 |
| ⚡ **Demo Mode**         | Works WITHOUT MongoDB — uses in-memory data                            |

---

## 🏗️ Project Structure

```
kodox-portfolio/
├── backend/          Express.js + Mongoose API
│   ├── models/       Admin, Enquiry, Project schemas
│   ├── routes/       auth, enquiry, projects
│   ├── middleware/   JWT auth guard
│   └── server.js     Entry point
└── frontend/         React + Vite app
    ├── src/
    │   ├── components/   Navbar, Hero3D, CursorGlow
    │   ├── pages/        Home, Projects, Enquiry, AdminLogin, AdminDashboard
    │   ├── context/      AuthContext (JWT state)
    │   └── utils/        api.js (Axios instance)
    └── index.html
```

---

## 🚀 Quick Start

### 1. Start Backend

```bash
cd backend
npm install
npm run dev
# ✅ Server starts at http://localhost:5000
```

### 2. Start Frontend

```bash
cd frontend
npm install
npm run dev
# ✅ App opens at http://localhost:5173
```

### 3. (Optional) MongoDB for data persistence

Install [MongoDB Community Edition](https://www.mongodb.com/try/download/community)  
Then start it: `net start MongoDB` (Windows)  
The backend auto-connects and seeds sample data.

---

## 🔐 Admin Credentials

| Field    | Value             |
| -------- | ----------------- |
| Email    | `admin@kodox.com` |
| Password | `Kodox@Admin2024` |

To change: Edit `backend/.env`

---

## 🌐 Pages

| URL                | Description                               |
| ------------------ | ----------------------------------------- |
| `/`                | Home (3D Hero + Services + About + Stats) |
| `/projects`        | Software & IoT projects with tab filter   |
| `/enquiry`         | Customer enquiry form                     |
| `/admin/login`     | Admin authentication                      |
| `/admin/dashboard` | Stats, enquiries, service distribution    |

---

## 🔧 Tech Stack

**Frontend:** React 18, Vite, React-Three-Fiber, Three.js, React Router v6, Axios, Vanilla CSS  
**Backend:** Express.js, Mongoose, JWT, bcryptjs, nodemon  
**Database:** MongoDB (optional — works in demo mode without it)
