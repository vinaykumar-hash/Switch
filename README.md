Switch

A web application for **clothing design, generation, and sharing**.  
Users can create unique clothing items, experiment with different styles, and share their creations with the community.

---

https://switchstyle.app/
---

##  Tech Stack

###  Frontend
- **Framework:** [React](https://reactjs.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **BaaS:** [Supabase](https://supabase.io/)

###  Backend
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express](https://expressjs.com/)
- **AI Integration:** [Google Generative AI (Gemini)](https://ai.google.dev/)
- **BaaS:** [Supabase](https://supabase.io/)

---

##  Setup Guide

### 1. Clone the Repository
```bash
git clone https://github.com/vinaykumar-hash/Switch.git
cd Switch
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd server
npm install
```

### 4. Environment Variables Setup

You’ll need **two `.env` files** — one in the **root** for the frontend and one in the **server** directory for the backend.

---

####  Frontend `.env`
Create a `.env` file in the **project root** and add:

```env
VITE_SUPABASE_URL="https://your-supabase-url.supabase.co"
VITE_PROJECT_ID="your-project-id"
VITE_SUPABASE_KEY="your-supabase-anon-key"
# Leave empty when frontend and API are deployed together on Vercel.
# Set to http://localhost:5000 only when running the API separately locally.
VITE_BACKEND_URL=""
```

---

####  Backend `/server/.env`
Create a `.env` file in the **server** folder and add:

```env
PORT=5000
GEMINI_API_KEY="your-google-gemini-api-key"

# Supabase configuration
VITE_SUPABASE_URL="https://your-supabase-url.supabase.co"
VITE_PROJECT_ID="your-project-id"
SUPABASE_SERVICE_KEY="your-supabase-service-role-key"
VITE_SUPABASE_KEY="your-supabase-anon-key"
```

>  **Important:**  
> Never expose private or service-role Supabase keys in public repositories.  
> Keep `.env` files **excluded from Git** using a `.gitignore` file.

---

### 5. Run the Development Servers

#### Frontend
```bash
npm run dev
```

#### Backend
```bash
cd server
npm run dev
```

Both servers should now be running locally — typically:  
- Frontend → `http://localhost:5173`  
- Backend → `http://localhost:5000`

## Deploy frontend and backend as one Vercel project

This repository includes `vercel.json` and `api/index.js`, so Vercel builds the
Vite application into `dist` and serves the Express API as one serverless
function from the same deployment. The Express implementation is in `server/`;
only the single Vercel entry point is kept in `api/`. All `/api/*` requests are
routed to Express; the remaining requests serve the React application.

For local development, the API listener is `server/server.js`. Run
`node server/server.js` from the repository root, or use `npm run dev` inside
the `server` directory.

1. Import this repository as **one** Vercel project. Keep the project Root
   Directory set to the repository root (do not select `api`).
2. Vercel reads the included build, install, output, and routing configuration.
   No custom build settings are required.
3. Add these environment variables to the Vercel project for Production,
   Preview, and Development as appropriate:
   `GEMINI_API_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY`,
   `SUPABASE_SERVICE_KEY`, `UPSTASH_REDIS_REST_URL`, and
   `UPSTASH_REDIS_REST_TOKEN`.
   If you use a custom frontend domain other than `switchstyle.app`, also set
   `ALLOWED_ORIGINS` to that HTTPS origin (or a comma-separated list of allowed
   origins). Vercel's own deployment URL is allowed automatically.
4. Leave `VITE_BACKEND_URL` unset (or set it to an empty value). The frontend
   then calls its own `/api/...` routes, avoiding a second deployment and CORS.

`SUPABASE_SERVICE_KEY` and `GEMINI_API_KEY` are server-only values. Do not name
them with a `VITE_` prefix or expose them in the frontend environment.

---

##  API Keys Setup

To run the app, you’ll need:

- **Supabase Project Keys:**  
  From your [Supabase Project Settings → API](https://supabase.com/dashboard).
- **Google Generative AI (Gemini) Key:**  
  From [Google AI Studio](https://aistudio.google.com/).

Add them to the `.env` files as shown above.

---

##  Known Bugs / Issues

1. **Generated Clothes Not Visible Immediately**  
   - After generating new clothing designs, they don’t appear instantly.  
   - **Workaround:** Refresh the page or click **Creations → Clothes** again.  
   -  *Fix coming in the next push.*

2. **Enhanced Prompt Display Format**  
   - The enhanced prompt currently returns as raw JSON instead of formatted text.  
   -  *Will be fixed in the next update.*

---

##  Upcoming Improvements
- Fix for immediate item rendering post-generation.  
- Proper parsing of AI-enhanced prompts.  
- Integration of user profiles and community sharing.  
- Gallery view with filters and search.  
- Better mobile responsiveness.

---

##  Author

**Vinay Kumar**  
UI/UX Designer & Full Stack Developer  
📎 [GitHub](https://github.com/vinaykumar-hash) • [Behance](https://www.behance.net/vinaykumar-hash)

---


