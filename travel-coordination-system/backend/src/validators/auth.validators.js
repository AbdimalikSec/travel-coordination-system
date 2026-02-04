import { body } from "express-validator";

export const registerValidator = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be 2–50 characters")
    .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ\s'-]*$/)
    .withMessage("Name must contain letters only"),

  body("email")
    .isEmail()
    .withMessage("Valid email required")
    .normalizeEmail(),

  body("phone")
    .trim()
    .matches(/^\+?[0-9\s-]{7,20}$/)
    .withMessage("Phone must be 7–20 digits (spaces and + allowed)"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password min 6 chars")
];

export const loginValidator = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password is required")
];
