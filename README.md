<div align="center">
  <img src="frontend/public/leaf.svg" height="70" alt="AnnapurnaAI logo" />
  <h1>AnnapurnaAI – Ancient Indian Food Recommender</h1>
  <p>
    Ayurvedic-inspired wellness platform blending React, Express, and MongoDB to deliver personalised food, remedy, and lifestyle recommendations.
  </p>
</div>

## ✨ Features

- **Secure Auth** — Email/password sign up & login with JWT, salted hashing, and protected API routes.
- **Profile Ritual** — Guided onboarding to capture height, weight, activity level, diseases, and herbal preferences.
- **Holistic Dashboard** — Health score, daily metrics, trend charts (Recharts), and ritual reflections in an Ayurvedic UI.
- **Smart Recommendations** — Disease-aware food suggestions, remedy library, and conversational guidance.
- **Responsive Experience** — Earthy green–beige–brown Tailwind theme tuned for mobile and desktop.
- **Vercel Ready** — Static React frontend + Express API deployed via Vercel serverless functions.

## 🏗️ Tech Stack

- **Frontend**: React 19, Vite, React Router, Tailwind CSS, Recharts, Axios, Heroicons
- **Backend**: Node.js 18+, Express, Mongoose, JWT, bcryptjs, Morgan, CORS
- **Database**: MongoDB Atlas (connection via `MONGODB_URI`)
- **Deployment**: Vercel (`vercel.json` configured for frontend + API)

## 📦 Project Structure

```
.
├── api/                      # Express serverless API (auth, profile, stats, nutrition, chatbot)
├── frontend/                 # React application (pages, components, context)
├── vercel.json               # Monorepo build + routing configuration
├── package.json              # Backend dependencies and shared scripts
└── .env.example              # Backend environment defaults
```

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

| Variable       | Description                                  |
| -------------- | -------------------------------------------- |
| `MONGODB_URI`  | MongoDB Atlas connection string              |
| `JWT_SECRET`   | Secret string for signing JWT access tokens  |
| `CLIENT_ORIGIN`| Comma-separated list of allowed frontends    |
| `PORT`         | Local Express port (defaults to `4000`)      |

For the React app, copy `frontend/.env.example` to `frontend/.env.local` (or `.env`) and set the API base URL if needed:

```bash
cp frontend/.env.example frontend/.env.local
```

| Variable         | Description                                        |
| ---------------- | -------------------------------------------------- |
| `VITE_API_URL`   | API base URL (use `http://localhost:4000/api` in dev) |

## 🚀 Local Development

```bash
# install dependencies (backend + frontend)
npm install

# start the API (with hot reload if you prefer nodemon)
npm run dev:server

# in another terminal, run the React dev server
npm run dev
```

Open http://localhost:5173 to explore AnnapurnaAI. API requests proxy to the Express server at http://localhost:4000/api.

## 🧪 Production Build & Verification

```bash
# build the React frontend
npm run build

# (optional) preview the production build locally
npm --prefix frontend run preview
```

Ensure your MongoDB Atlas cluster and `JWT_SECRET` are configured before deploying.

## ☁️ Vercel Deployment

The repository is preconfigured for Vercel. To deploy:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-4bc8b420
```

Configure the following environment variables in the Vercel dashboard:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_ORIGIN` (e.g., `https://agentic-4bc8b420.vercel.app`)

After deployment, verify:

```bash
curl https://agentic-4bc8b420.vercel.app
```

## 📚 API Overview

| Method | Endpoint                          | Description                                |
| ------ | --------------------------------- | ------------------------------------------ |
| POST   | `/api/auth/signup`                | Register user and return JWT               |
| POST   | `/api/auth/login`                 | Authenticate user                          |
| GET    | `/api/auth/me`                    | Fetch current user profile                 |
| PUT    | `/api/profile`                    | Update height, weight, activity, diseases  |
| GET    | `/api/profile`                    | Retrieve profile data                      |
| GET    | `/api/stats`                      | Fetch recent stats + health score          |
| POST   | `/api/stats`                      | Upsert daily metrics                       |
| GET    | `/api/nutrition/foods`            | List Ayurvedic foods                       |
| GET    | `/api/nutrition/foods/recommendations` | Authenticated recommendations         |
| GET    | `/api/nutrition/remedies`         | Remedy library                             |
| POST   | `/api/chatbot`                    | Rule-based conversational guide            |

## 🧭 UX Highlights

- Ayurvedic theme with custom Tailwind palette and typography.
- Responsive navigation with authenticated routes.
- Dashboard analytics powered by Recharts with gradient visuals.
- Chatbot and remedies provide contextual Ayurvedic guidance.
- Accessible forms with descriptive microcopy.

---

May your nourishment be sattvic and your wellbeing abundant. 🌿
