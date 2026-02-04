import { body } from "express-validator";

export const destinationCreateValidator = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage("Name must be 2–60 characters")
    .matches(/[A-Za-zÀ-ÖØ-öø-ÿ]/)
    .withMessage("Name must contain letters"),

  body("country")
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage("Country must be 2–60 characters")
    .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/)
    .withMessage("Country must contain letters only"),

  body("description")
    .optional()
    .isString()
    .isLength({ max: 200 })
    .withMessage("Description max 200 characters")
];
