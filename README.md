# TinyLink – URL Shortener

A clean, modern, production‑ready URL shortener application inspired by Bit.ly.  
Built using **React (Vite)**, **Node.js + Express**, and **PostgreSQL (NeonDB)**.

---

## 🚀 Live Demo (Replace with Your Links)

### 🔗 Frontend (Live Website)
**https://tiny-link-one-phi.vercel.app/**

### 🔗 Backend (API Base URL)
**https://tinylink-1-wh7e.onrender.com**

### 🗄 GitHub Repositories  
**https://github.com/kuppamkamalesh/TinyLink**

### 🎥 Walkthrough Video  
**https://your-video-link.com**

---

## 🔥 Features

### ✔ Create short URLs with optional custom code  
### ✔ Real-time click tracking  
### ✔ Last-click timestamp  
### ✔ Clean analytics modal  
### ✔ Delete links instantly  
### ✔ Copy short URL button  
### ✔ Auto UI update when link is opened  
### ✔ Search/filter links  
### ✔ Smooth animations and modern card UI  
### ✔ Healthcheck endpoint for automated testing

---

## 🧱 Technology Stack

### **Frontend**
- React + Vite
- Modern CSS (no Tailwind)
- Axios for API requests
- React Router DOM
- Modal components

### **Backend**
- Node.js + Express
- PostgreSQL (Neon Database)
- pg module
- CORS enabled
- REST API

---

## 📡 API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/links` | Create short link |
| GET | `/api/links` | Get all links |
| GET | `/api/links/:code` | Get single link stats |
| DELETE | `/api/links/:code` | Delete link |
| GET | `/:code` | Redirect |
| GET | `/healthz` | Health check |

---

## 🗄 Database Schema (Neon PostgreSQL)

```sql
CREATE TABLE links (
  code VARCHAR(10) PRIMARY KEY,
  target_url TEXT NOT NULL,
  clicks INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  last_clicked TIMESTAMP
);
```

---

## ⚙ Environment Variables

### **Backend (.env)**

```
DATABASE_URL=your_neon_database_url
PORT=3000
```

### **Frontend (.env)**

```
VITE_BACKEND_URL=https://your-backend-url.onrender.com
```

---

## ▶ Running Locally

### **1. Backend**

```bash
cd backend
npm install
npm run dev
```

### **2. Frontend**

```bash
cd frontend
npm install
npm run dev
```

---

## 🚀 Deployment

### **Backend (Render)**  
1. Create new Web Service  
2. Select GitHub repo  
3. Add `DATABASE_URL` + `PORT`  
4. Deploy

### **Frontend (Netlify / Vercel)**
1. Set build command:

```
npm run build
```

2. Publish directory:  
```
dist
```

3. Add environment:  
```
VITE_BACKEND_URL=your-render-backend-url
```

---


## 👤 Author

**Kamalesh**  
Full‑Stack Developer

---
