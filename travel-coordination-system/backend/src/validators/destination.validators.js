import { body } from "express-validator";

export const destinationCreateValidator = [
  body("name").trim().notEmpty().withMessage("Name required"),
  body("country").trim().notEmpty().withMessage("Country required"),
  body("description").optional().isString()
];
