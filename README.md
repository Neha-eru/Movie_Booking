# 🎬 CineBook - Movie Ticket Booking System

## Tech Stack
- **Frontend:** React (Vite) + Bootstrap + Axios
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT

## Quick Start

### 1. Prerequisites
- Node.js 18+
- MongoDB running locally on port 27017

### 2. Setup Environment
```bash
cp server/.env.example server/.env
# Edit server/.env if needed
```

### 3. Install Dependencies
```bash
npm install          # installs concurrently
cd server && npm install
cd ../client && npm install
```

### 4. Run the Project
```bash
# From root directory:
npm run dev
```
- **Frontend:** http://localhost:5173
- **Backend:**  http://localhost:5000

## Features
| Feature | Role |
|---|---|
| Register / Login | All |
| Browse Movies | All |
| View Shows | All |
| Seat Selection & Booking | Logged-in User |
| My Bookings | Logged-in User |
| Add Movie / Show | Admin only |
| View All Bookings | Admin only |

## Getting Started
1. Register with **role: Admin** to add movies & shows
2. Register with **role: User** to browse and book tickets
3. Admin panel is at `/admin` (only visible to admins)

## API Endpoints
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/movies
POST   /api/movies          (admin)
DELETE /api/movies/:id      (admin)
GET    /api/shows
POST   /api/shows           (admin)
GET    /api/shows/:id
POST   /api/bookings        (auth)
GET    /api/bookings/my     (auth)
GET    /api/bookings/all    (admin)
```
