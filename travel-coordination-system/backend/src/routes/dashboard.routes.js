import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { stats } from "../controllers/dashboard.controller.js";

const router = Router();

router.get("/stats", requireAuth, requireRole("admin"), stats);

export default router;
