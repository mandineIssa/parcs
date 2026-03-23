import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import pool from "./db";
import { PARKS } from "./src/constants";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Parcly API is running" });
  });

  // Fetch all parks from MySQL with fallback
  app.get("/api/parks", async (req, res) => {
    try {
      // Set a short timeout for the database query to avoid hanging in cloud environment
      const [rows] = await Promise.race([
        pool.query("SELECT * FROM parks"),
        new Promise((_, reject) => setTimeout(() => reject(new Error('DB Timeout')), 2000))
      ]) as any;

      const parks = (rows as any[]).map(park => ({
        ...park,
        features: typeof park.features === 'string' ? JSON.parse(park.features) : park.features,
        rating: parseFloat(park.rating)
      }));
      res.json(parks);
    } catch (error) {
      console.warn("Database connection failed, falling back to mock data:", error);
      // Fallback to constants for preview environment
      res.json(PARKS);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
