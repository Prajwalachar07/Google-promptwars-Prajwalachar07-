# 🍳 CookMate AI

> Your personal AI-powered Indian cooking companion

CookMate AI generates a personalized cooking plan for your day — including breakfast, lunch, dinner, grocery list, budget summary, ingredient substitutions, and a cooking timeline — powered by Google Gemini 2.5 Flash.

---

## Project Structure

```
cookmate-ai/
├── frontend/          # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── services/     # API service layer
│   │   ├── types/        # TypeScript interfaces
│   │   └── App.tsx       # Root component
│   └── .env.example
│
└── backend/           # FastAPI + Python
    ├── app/
    │   ├── api/routes/   # HTTP route handlers
    │   ├── core/         # Config, settings
    │   ├── schemas/      # Pydantic models
    │   ├── services/     # Gemini service, prompt builder
    │   └── main.py       # FastAPI app entry
    ├── requirements.txt
    └── .env.example
```

---

## Quick Start

### 1. Backend Setup

```bash
cd backend

# Copy environment variables
copy .env.example .env

# Edit .env and add your Gemini API key:
# GEMINI_API_KEY=your_key_here

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload --port 8000
```

API docs available at: http://localhost:8000/docs

### 2. Frontend Setup

```bash
cd frontend

# Copy environment variables
copy .env.example .env

# Install dependencies
npm install

# Run the dev server
npm run dev
```

App available at: http://localhost:5173

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key |
| `ALLOWED_ORIGINS` | CORS allowed origins (default: `http://localhost:5173`) |
| `DEBUG` | Enable debug mode (default: `false`) |

### Frontend (`frontend/.env`)
| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Backend API URL (default: `http://localhost:8000`) |

---

## Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com)
2. Click **Get API Key**
3. Copy the key into `backend/.env`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, TypeScript |
| Styling | Vanilla CSS (custom design system) |
| Backend | FastAPI, Python 3.11+ |
| AI | Google Gemini 2.5 Flash |
| Validation | Pydantic v2 |

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/v1/generate-plan` | Generate a full meal plan |
| `GET` | `/api/v1/health` | Health check |

### Example Request

```bash
curl -X POST http://localhost:8000/api/v1/generate-plan \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Priya",
    "diet_preference": "vegetarian",
    "budget_inr": 300,
    "cooking_time_mins": 60,
    "pantry_items": ["dal", "rice", "onion", "tomato"],
    "allergies": null
  }'
```
