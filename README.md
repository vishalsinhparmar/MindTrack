# Mental Wellness Tracker

Phase 1 foundation for a student-focused mental wellness tracker for JEE, NEET, UPSC, GATE, CAT, CUET, and other high-pressure exam preparation journeys.

Phase 1 does not implement AI analysis. It builds the secure data collection and visualization base that later AI features can use.

## Features

- JWT registration, login, logout, and protected routes
- Daily wellness check-ins with mood, stress, sleep, study hours, and journal entry
- MongoDB persistence through Mongoose models
- Dashboard cards for current mood, stress, sleep, and study load
- AI-enabled wellness scoring engine with overall score and six category scores
- Behavioral analysis that turns journal and check-in patterns into actionable wellness insights
- Personalized insights and recommendations generated from recent wellness data
- Last 7 days and last 30 days history
- Recharts visualizations for mood, stress, sleep, and study trends
- Responsive React UI with dark mode
- Secure Express API with Helmet, CORS, rate limiting, validation, and environment config
- Functional backend modules using controller, service, and repository layers

## Tech Stack

Frontend: Vite, React, Tailwind CSS, React Router DOM, Redux Toolkit, RTK Query, React Hook Form, Axios, Recharts.

Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Joi, Helmet, CORS, express-rate-limit.

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on `http://localhost:5000` by default.

Required environment variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/wellness-tracker
JWT_SECRET=change-this-secret
CLIENT_URL=http://localhost:3000
NODE_ENV=development
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.2
AI_SCORING_MODE=fallback
```

Set `AI_SCORING_MODE=openai` and provide `OPENAI_API_KEY` to enable real AI-generated scoring insights. Without a key, the API uses the local deterministic scoring engine as a fallback.

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000` through Vite. The Vite proxy forwards `/api` requests to `http://localhost:5000`.

## API Summary

Authentication:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/profile`

Wellness:

- `POST /api/wellness`
- `GET /api/wellness`
- `GET /api/wellness/recent?days=7`
- `GET /api/wellness/latest`
- `GET /api/wellness/stats?days=30`
- `GET /api/wellness/scores?days=30`
- `GET /api/wellness/:id`
- `PUT /api/wellness/:id`
- `DELETE /api/wellness/:id`

Health:

- `GET /api/health`

## Verification

```bash
cd frontend
npm run build
```

```bash
cd backend
node -e "require('./src/app'); console.log('backend app loaded')"
```

## Phase 2 Ready

The app now goes beyond storage: it analyzes student behavior from mood, stress, sleep, study, and journal signals, then turns those patterns into explainable wellness scores and recommendations. A live LLM layer can be added later for deeper natural-language analysis.
