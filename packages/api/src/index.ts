import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import routes from "./routes";
import { errorHandler } from "./middleware/errorHandler";
import { sessionService } from "./services/session.service";

const app = express();
const PORT = process.env.API_PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api", routes);

app.use(errorHandler);

// Expire inactive TV sessions every 5 minutes
const SESSION_CLEANUP_INTERVAL = 5 * 60 * 1000;
setInterval(async () => {
  try {
    const count = await sessionService.expireInactiveSessions();
    if (count > 0) console.log(`Expired ${count} inactive TV sessions`);
  } catch (err) {
    console.error("Session cleanup error:", err);
  }
}, SESSION_CLEANUP_INTERVAL);

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

export default app;
