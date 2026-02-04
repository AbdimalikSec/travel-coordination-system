import { body } from "express-validator";

export const updateRoleValidator = [
  body("role").isIn(["user", "admin"]).withMessage("role must be user or admin")
];
