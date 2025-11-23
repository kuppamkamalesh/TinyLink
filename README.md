# TinyLink - URL Shortener

TinyLink is a full‑stack URL shortener similar to Bit.ly.  
Users can shorten URLs, and manage links with a clean dashboard UI.

---

## 🚀 Tech Stack

### **Frontend**
- React (Vite)
- Modern CSS (no Tailwind)
- Axios for API calls
- Modal-based stats view
- Smooth animations + clean UI

### **Backend**
- Node.js + Express
- PostgreSQL (Neon DB)
- pg library for queries
- Deployed backend URL via `VITE_BACKEND_URL`

---

## 🌐 Features

### 🔗 Link Management
- Create short links  
- Optional custom codes  
- Delete links  
- Copy short URL  
- Open link in new tab  

### 📊 Analytics
- Per-link stats  
- Click count  
- Last clicked timestamp  
- Real-time update when user opens a link  

### 💾 Storage (PostgreSQL)
- `links` table stores:
  - code
  - target_url
  - clicks
  - created_at
  - last_clicked

### ⚙ API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/links` | Create a short link |
| GET | `/api/links` | Get all links |
| GET | `/api/links/:code` | Get stats for code |
| DELETE | `/api/links/:code` | Delete link |
| GET | `/:code` | Redirect handler |
| GET | `/healthz` | Health check |

---

## 🗄 Database Schema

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

## 📦 Frontend Setup

```bash
cd frontend
npm install
```

Create `.env`:

```
VITE_BACKEND_URL=https://your-backend-url.onrender.com
```

Start dev server:

```bash
npm run dev
```

---

## 🛠 Backend Setup

```bash
cd backend
npm install
```

Create `.env`:

```
DATABASE_URL=your_neon_postgres_url
PORT=3000
```

Run backend:

```bash
npm run dev
```

---

## 🚀 Deploy Instructions

### Backend (Render)
1. Create new web service  
2. Connect GitHub repo  
3. Add env variables  
4. Deploy  

### Frontend (Netlify/Vercel)
1. Set build command:
```
npm run build
```
2. Set publish directory:
```
dist
```
3. Add frontend `.env` with backend URL  
4. Deploy  

---

## 🧑‍💻 Author
Kamalesh – Full‑stack developer.

---
