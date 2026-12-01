import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import productRoutes from "./routes/productRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandlers.js";

export function createApp({ clientOrigins }) {
  const app = express();

  app.disable("x-powered-by");
  // Read-only API, so only GET (and HEAD) are allowed cross-origin
  app.use(cors({ origin: clientOrigins, methods: ["GET", "HEAD"] }));

  app.get("/api/health", (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({ status: connected ? "ok" : "down" });
  });

  app.use("/api/products", productRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
