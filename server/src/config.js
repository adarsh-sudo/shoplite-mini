import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

// Reads server/.env when it exists, wherever the server is started from (the
// project root or server/). Every setting also has a working default.
dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });

const list = (value, fallback) =>
  value ? value.split(",").map((item) => item.trim()).filter(Boolean) : fallback;

export const config = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/shoplite",
  // Browsers only let these origins read API responses (Vite dev and preview ports)
  clientOrigins: list(process.env.CLIENT_ORIGIN, [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
  ]),
};

// Hide any user:password in a connection string before it reaches a log
export const redact = (uri) => uri.replace(/\/\/[^@/]+@/, "//***@");
