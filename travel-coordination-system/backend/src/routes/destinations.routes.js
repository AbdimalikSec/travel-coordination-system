import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import {
  createDestination,
  listDestinations,
  updateDestination,
  deleteDestination
} from "../controllers/destinations.controller.js";
import { destinationCreateValidator } from "../validators/destination.validators.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

router.get("/", requireAuth, listDestinations);
router.post("/", requireAuth, requireRole("admin"), destinationCreateValidator, validate, createDestination);
router.put("/:id", requireAuth, requireRole("admin"), updateDestination);
router.delete("/:id", requireAuth, requireRole("admin"), deleteDestination);

export default router;
