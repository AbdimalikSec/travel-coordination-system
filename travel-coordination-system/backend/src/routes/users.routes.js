import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { listUsers, updateUserRole, deleteUser } from "../controllers/users.controller.js";
import { updateRoleValidator } from "../validators/user.validators.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

router.get("/", requireAuth, requireRole("admin"), listUsers);
router.put("/:id/role", requireAuth, requireRole("admin"), updateRoleValidator, validate, updateUserRole);
router.delete("/:id", requireAuth, requireRole("admin"), deleteUser);

export default router;
