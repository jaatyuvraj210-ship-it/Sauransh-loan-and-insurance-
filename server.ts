import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/leads", async (req, res) => {
    const { name, mobile, loanType, monthlyIncome, city } = req.body;
    console.log("New Lead Received:", { name, mobile, loanType, monthlyIncome, city });
    res.json({ success: true, message: "Lead submitted successfully" });
  });

  app.post("/api/newsletter", (req, res) => {
    const { email } = req.body;
    console.log("Newsletter Subscription:", email);
    res.json({ success: true, message: "Subscribed successfully" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
