import express from "express";
import cors from "cors";
import morgan from "morgan";
import passport from "passport";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/users.routes.js";
import destinationRoutes from "./routes/destinations.routes.js";
import tripRoutes from "./routes/trips.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

import { setupPassport } from "./config/passport.js";
import { env } from "./config/env.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
  app.use(express.json());
  app.use(morgan("dev"));

  app.use(passport.initialize());
  setupPassport();

  app.get("/", (req, res) => res.json({ message: "Travel Coordination API running" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/destinations", destinationRoutes);
  app.use("/api/trips", tripRoutes);
  app.use("/api/dashboard", dashboardRoutes);

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  });

  return app;
}
