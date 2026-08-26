import express, { type Application } from "express";
import cors from "cors";
import songRoutes from "./routes/song.routes.js"
const app: Application = express();

// Middleware
app.use(cors())
app.use(express.json());

// Routes
app.get("/", (_req, res) => {
  res.json({
    message: "Music Box API is running!",
  });
});
app.use("/api/songs",songRoutes)


export default app;
