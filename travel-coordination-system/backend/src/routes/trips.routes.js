import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import {
  createTrip,
  listTrips,
  getTrip,
  joinTrip,
  leaveTrip,
  deleteTrip
} from "../controllers/trips.controller.js";
import { tripCreateValidator } from "../validators/trip.validators.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

router.get("/", requireAuth, listTrips);
router.post("/", requireAuth, tripCreateValidator, validate, createTrip);
router.get("/:id", requireAuth, getTrip);
router.post("/:id/join", requireAuth, joinTrip);
router.delete("/:id/leave", requireAuth, leaveTrip);
router.delete("/:id", requireAuth, deleteTrip);

export default router;
