import { body } from "express-validator";

export const tripCreateValidator = [
  body("destinationId").notEmpty().withMessage("destinationId required"),
  body("date").notEmpty().withMessage("date required")
];
