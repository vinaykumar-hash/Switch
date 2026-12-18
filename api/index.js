// Keep this directory to a single file: Vercel treats every supported file in
// api/ as a serverless function. The Express implementation lives in server/.
import app from "../server/app.js";

export default app;
