# 🏙️ AI Smart Civic Services

An end-to-end civic complaint management system. Citizens submit complaints
(text + optional photo + optional location), an AI model automatically
classifies each complaint (category, priority, one-line summary), and city
admins manage everything from a dashboard with filters and charts.

---

## 1. Folder Structure

```
ai-smart-civic-services/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # admin login/register logic
│   │   └── complaintController.js # create/list/update/stats logic
│   ├── middleware/
│   │   ├── auth.js                # JWT protect middleware
│   │   └── upload.js              # multer image upload config
│   ├── models/
│   │   ├── Admin.js                # admin schema (bcrypt password)
│   │   └── Complaint.js            # complaint schema
│   ├── routes/
│   │   ├── authRoutes.js           # /api/auth/*
│   │   └── complaintRoutes.js      # /complaint, /complaints, /complaint/:id
│   ├── services/
│   │   └── aiService.js            # calls OpenAI/Claude, builds the prompt
│   ├── scripts/
│   │   └── seedAdmin.js            # creates the first admin user
│   ├── uploads/                    # uploaded complaint images (served statically)
│   ├── .env.example
│   ├── package.json
│   └── server.js                   # app entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js               # axios instance
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx    # submission form + image preview + AI result
│   │   │   ├── ComplaintList.jsx    # admin table w/ status dropdown
│   │   │   └── StatsCharts.jsx      # Chart.js bar + pie charts
│   │   ├── pages/
│   │   │   ├── ComplaintPage.jsx    # public complaint submission page
│   │   │   ├── AdminLogin.jsx       # admin login page
│   │   │   └── AdminDashboard.jsx   # admin dashboard (list, filters, charts)
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx                  # routes
│   │   └── main.jsx                 # React entry point
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md   ← you are here
```

---

## 2. Backend — REST API

| Method | Route                | Auth required | Description |
|--------|-----------------------|:---:|--------------|
| POST   | `/complaint`           | No | Submit a new complaint (multipart form: `complaintText`, optional `image`, optional `lat`/`lng`). Runs the AI classifier and saves to MongoDB. |
| GET    | `/complaints`          | No | List all complaints. Supports query filters `?category=Water&priority=High&status=Pending`. |
| GET    | `/complaints/stats`    | No | Aggregated counts for dashboard charts. |
| PATCH  | `/complaint/:id`       | **Yes** | Update a complaint's `status` (`Pending`, `In Progress`, `Resolved`). |
| POST   | `/api/auth/register`   | No | Create an admin account (used once, or use the seed script). |
| POST   | `/api/auth/login`      | No | Admin login → returns a JWT. |

All source files are commented inline to explain the logic (see `backend/`).

---

## 3. AI Integration — How the Prompt Works

The core logic lives in `backend/services/aiService.js`.

**Flow:**
1. The citizen's raw `complaintText` is inserted into a structured prompt template (`buildPrompt`).
2. The prompt instructs the model to act as a civic-complaint classifier and
   return **only** a JSON object — no prose, no markdown fences — containing:
   ```json
   {
     "category": "Water | Garbage | Road | Electricity | Drainage | Other",
     "priority": "Low | Medium | High | Critical",
     "summary": "short actionable one-sentence summary"
   }
   ```
3. Priority guidelines are embedded directly in the prompt (e.g. "Critical = immediate danger to life/safety") so the model's judgment is consistent and explainable.
4. The raw AI response is parsed with `safeParseJSON` (strips stray code fences) and then **validated** with `normalizeResult`, which forces `category`/`priority` to fall back to safe defaults (`"Other"` / `"Medium"`) if the model ever returns something unexpected. This guarantees bad AI output can never corrupt the database.
5. `AI_PROVIDER` in `.env` toggles between **OpenAI** (`gpt-4o-mini`) and **Anthropic Claude** (`claude-sonnet-4-6`) — both share the exact same prompt, so switching providers requires no other code changes.
6. If no API key is configured or the AI call fails/times out, a lightweight **keyword-based fallback** (`keywordFallback`) kicks in so the app still works end-to-end in local/demo environments without any AI key.

**Example**

Input:
```
"There is a large water leak near the road and traffic is blocked"
```

Output:
```json
{
  "category": "Water",
  "priority": "High",
  "summary": "Water leak causing traffic disruption"
}
```

---

## 4. Database (MongoDB)

**Complaint** document:
```js
{
  complaintText: String,
  image: String | null,        // "/uploads/<filename>"
  location: { lat: Number, lng: Number },
  category: String,            // Water | Garbage | Road | Electricity | Drainage | Other
  priority: String,            // Low | Medium | High | Critical
  summary: String,
  status: String,               // Pending | In Progress | Resolved
  createdAt: Date,
  updatedAt: Date
}
```

**Admin** document:
```js
{
  name: String,
  email: String,
  password: String   // bcrypt hash, never plain text
}
```

---

## 5. Setup Guide — Step by Step

### Prerequisites
- Node.js 18+ and npm
- MongoDB running locally (`mongodb://localhost:27017`) **or** a free MongoDB Atlas cluster
- An OpenAI API key **or** an Anthropic API key (optional — the app falls back to keyword classification without one)

### Step 1 — Clone / unzip the project
```bash
cd ai-smart-civic-services
```

### Step 2 — Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
Now open `.env` and fill in:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string
- `AI_PROVIDER` — `openai` or `claude`
- `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` — your key
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — credentials for the seeded admin account

Create the admin account:
```bash
npm run seed:admin
```

Start the backend:
```bash
npm run dev        # with auto-reload (nodemon)
# or
npm start
```
The API will run at **http://localhost:5000**.

### Step 3 — Frontend setup
Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
```
(The default `VITE_API_URL=http://localhost:5000` works out of the box if you didn't change the backend port.)

Start the frontend:
```bash
npm run dev
```
The app will run at **http://localhost:5173**.

### Step 4 — Use the app
1. Go to `http://localhost:5173` → submit a complaint → see the AI-generated category/priority/summary.
2. Go to `http://localhost:5173/admin/login` → log in with the admin credentials from your `.env`.
3. On the dashboard, filter by category/priority, update statuses, and view the charts.

---

## 6. Bonus Features Included

- ✅ **Location capture** — "Use My Current Location" button uses the browser Geolocation API and stores `lat`/`lng` with the complaint.
- ✅ **Admin authentication** — JWT-based login (`bcryptjs` password hashing + `jsonwebtoken`), with the dashboard route protected client-side and status updates protected server-side.
- ✅ **Image preview** — selected images are previewed instantly in the submission form before upload, and thumbnails are shown in the admin table.

---

## 7. Tech Stack Summary

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, React Router, Axios, Chart.js / react-chartjs-2 |
| Backend | Node.js, Express, Mongoose, Multer, JWT, bcryptjs |
| Database | MongoDB |
| AI | OpenAI (`gpt-4o-mini`) or Anthropic Claude (`claude-sonnet-4-6`), switchable via env var |

---

## 8. Notes for Production

- Move uploaded images to cloud storage (S3, Cloudinary, etc.) instead of local disk.
- Add rate-limiting to `/complaint` to prevent spam submissions.
- Add pagination to `GET /complaints` for large datasets.
- Consider queuing AI calls (e.g. via a job queue) if submission volume is high, so submission isn't blocked on AI latency.
- Add HTTPS and set `secure`/`httpOnly` cookies instead of `localStorage` for the JWT in a hardened production deployment.
