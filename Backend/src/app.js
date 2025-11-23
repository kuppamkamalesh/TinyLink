import express from "express";
import cors from "cors";

import urlRoutes from "./routes/url.js";
import redirectRoutes from "./routes/redirect.js";
import healthRoutes from "./routes/health.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test: root
app.get("/", (req, res) => {
  res.send("TinyLink Backend Running");
});

// API routes
app.use("/healthz", healthRoutes);
app.use("/api/links", urlRoutes);

// Redirect route (IMPORTANT: must be LAST)
app.use("/", redirectRoutes);

export default app;
